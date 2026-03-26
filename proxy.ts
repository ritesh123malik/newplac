// middleware.ts — Protect authenticated routes
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

const PROTECTED_PATHS = ['/dashboard', '/resume', '/roadmap', '/profile', '/admin', '/settings'];
const ADMIN_PATHS = ['/admin'];
const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || '').split(',');

// Simple in-memory rate limiter (Warning: This resets on server restart/hot-reload)
const rateLimit = new Map();

export default async function proxy(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request,
    });

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder';

    const isProtected = PROTECTED_PATHS.some((path) => request.nextUrl.pathname.startsWith(path));
    const isAuthRoute = request.nextUrl.pathname.startsWith('/auth');
    const isApi = request.nextUrl.pathname.startsWith('/api/');
    const isAiApi = request.nextUrl.pathname.startsWith('/api/ai');

    // ONLY initialize Supabase client if strictly necessary for auth checks or AI rate-limiting
    // This skips the 3-5s overhead for all public pages (Home, Practice, etc.)
    let user = null;
    if (isProtected || isAuthRoute || isAiApi) {
        const supabase = createServerClient(
            supabaseUrl,
            supabaseAnonKey,
            {
                cookies: {
                    getAll() {
                        return request.cookies.getAll();
                    },
                    setAll(cookiesToSet: { name: string; value: string; options?: any }[]) {
                        cookiesToSet.forEach(({ name, value }) =>
                            request.cookies.set(name, value)
                        )
                        supabaseResponse = NextResponse.next({ request })
                        cookiesToSet.forEach(({ name, value, options }) =>
                            supabaseResponse.cookies.set(name, value, options)
                        )
                    },
                },
            }
        );

        // Only call getUser if it's not an API (we skip getUser for /api/ to save 10s of network latency)
        if (!isApi) {
            const { data } = await supabase.auth.getUser();
            user = data?.user;
        }

        // Rate limiting for AI endpoints
        if (isAiApi) {
            const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'anonymous';
            const now = Date.now();
            const windowMs = 60 * 1000; // 1 minute
            const maxRequests = 10; // 10 requests per minute per user

            const userRate = rateLimit.get(ip) || { count: 0, reset: now + windowMs };

            if (now > userRate.reset) {
                userRate.count = 1;
                userRate.reset = now + windowMs;
            } else {
                userRate.count++;
            }

            rateLimit.set(ip, userRate);

            if (userRate.count > maxRequests) {
                return new NextResponse('Rate limit exceeded. Please slow down.', { status: 429 });
            }
        }
    }

    if (isProtected && !user) {
        const loginUrl = new URL('/auth/login', request.url);
        loginUrl.searchParams.set('redirect', request.nextUrl.pathname);
        return NextResponse.redirect(loginUrl);
    }

    if (isAuthRoute && user) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // Check admin access
    if (ADMIN_PATHS.some(p => request.nextUrl.pathname.startsWith(p))) {
        if (!user || !ADMIN_EMAILS.includes(user.email || '')) {
            return NextResponse.redirect(new URL('/dashboard', request.url));
        }
    }

    // CORS handling for Chrome Extension
    if (request.nextUrl.pathname.startsWith('/api/')) {
        const origin = request.headers.get('origin');
        if (origin?.startsWith('chrome-extension://')) {
            supabaseResponse.headers.set('Access-Control-Allow-Origin', origin);
            supabaseResponse.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
            supabaseResponse.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
        }
    }

    return supabaseResponse;
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * Feel free to modify this pattern to include more paths.
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
};
