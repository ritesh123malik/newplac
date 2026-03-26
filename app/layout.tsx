// app/layout.tsx
import type { Metadata } from 'next';
import { Outfit, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Layout } from '@/components/layout/Layout';
import AIFloatingButton from '@/components/ai/AIFloatingButton';
import { Toaster } from 'sonner';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-outfit',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PlacementIntel — Know What Companies Ask Before They Ask You',
  description: 'AI-powered interview prep. Company-wise questions, resume scoring, and personalized roadmaps for top tech placements.',
  keywords: 'placement preparation, interview questions, resume analyzer, DSA roadmap, Google interview, Microsoft interview',
  openGraph: {
    title: 'PlacementIntel',
    description: 'AI-powered placement preparation for engineering students.',
    type: 'website',
  },
};

import { ThemeProvider } from '@/components/theme-provider';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${inter.variable} ${jetbrainsMono.variable} font-body antialiased bg-bg-base text-text-primary selection:bg-brand-primary selection:text-white`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Layout>
            {children}
          </Layout>
          <AIFloatingButton />
          <Toaster position="top-right" closeButton richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
