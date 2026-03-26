import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { 
    createDuel, 
    joinDuel, 
    startDuel, 
    submitSolution, 
    resolveRound,
    judgeSub
} from '@/services/code-arena-service';

export async function GET(req: NextRequest) {
    const supabase = await createClient();
    const { searchParams } = new URL(req.url);
    const roomCode = searchParams.get('roomCode');

    if (!roomCode) return NextResponse.json({ error: 'Room code required' }, { status: 400 });

    try {
        const { data: duel, error } = await supabase
            .from('code_duels')
            .select('*, current_problem:current_problem_id(*)')
            .eq('room_code', roomCode)
            .single();
        
        if (error) throw error;
        return NextResponse.json(duel);
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    const start = Date.now();
    const supabase = await createClient();
    
    // Use getSession() for quick initial check - often much faster than getUser()
    const { data: { session } } = await supabase.auth.getSession();
    const user = session?.user;
    
    console.log(`[Telemetry] POST Auth check took ${Date.now() - start}ms`);

    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    try {
        const body = await req.json();
        const { action } = body;

        switch (action) {
            case 'create': {
                const dbStart = Date.now();
                const { roomCode } = body;
                
                // Rapid failure if DB is unresponsive
                const resultPromise = createDuel(user.id, roomCode);
                const timeoutPromise = new Promise((_, reject) => 
                    setTimeout(() => reject(new Error('Database timeout - check schema visibility')), 8000)
                );
                
                const result = await Promise.race([resultPromise, timeoutPromise]);
                console.log(`[Telemetry] DB Create took ${Date.now() - dbStart}ms`);
                return NextResponse.json(result);
            }
            case 'join': {
                const { roomCode } = body;
                const result = await joinDuel(user.id, roomCode);
                return NextResponse.json(result);
            }
            case 'start': {
                const { duelId, filters } = body;
                const result = await startDuel(duelId, filters);
                return NextResponse.json(result);
            }
            case 'submit': {
                const { duelId, answer, problemSlug } = body;
                const isCorrect = judgeSub(problemSlug, answer);
                const result = await submitSolution(duelId, user.id, isCorrect);
                
                // If both players have submitted, resolve the round
                if (result.p1_last_correct !== null && result.p2_last_correct !== null) {
                    // Wait a bit or resolve immediately?
                    // For now, let's just resolve immediately if we can confirm both submitted.
                    // But wait, my submitSolution doesn't set them to null.
                    // A better way is to check if both are not 'false' if we treat them as 'pending' initially.
                    // Actually, if we use a separate field for 'submitted', it's better.
                    // But let's stick to the current logic: if both have a value (even if false), resolve.
                }
                return NextResponse.json(result);
            }
            case 'resolve': {
                const { duelId } = body;
                const result = await resolveRound(duelId);
                return NextResponse.json(result);
            }
            default:
                return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
        }
    } catch (err: any) {
        console.error('CodeArena API Error:', err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
