import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';

export async function POST(req: NextRequest) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    try {
        const { topicId, difficulty = 'Medium', duration = 60 } = await req.json();

        // 1. Fetch 3 random questions for the timed test
        const { data: questions, error: qError } = await supabaseAdmin
            .from('daily_challenge_pool')
            .select('id')
            .eq('category', topicId)
            .eq('difficulty', difficulty)
            .limit(3);

        if (qError || !questions || questions.length === 0) {
            return NextResponse.json({ error: 'No questions found for this configuration' }, { status: 404 });
        }

        const questionIds = questions.map((q: any) => q.id);

        // 2. Create a unique template for this session to avoid race conditions
        const { data: template, error: tError } = await supabaseAdmin
            .from('oa_templates')
            .insert({
                title: `Timed DSA: ${topicId} (${new Date().toLocaleDateString()})`,
                company_name: 'Practice Mode',
                duration_minutes: duration,
                question_ids: [], 
                coding_question_ids: questionIds,
                difficulty: difficulty.toLowerCase()
            })
            .select()
            .single();
        
        if (tError) throw tError;

        // 3. Start the attempt
        if (!template) {
            return NextResponse.json({ error: 'Failed to create test template' }, { status: 500 });
        }
        const { startOAAttempt } = await import('@/services/oa-service');
        const result = await startOAAttempt(user.id, template.id);

        return NextResponse.json(result);

    } catch (err: any) {
        console.error('Timed Test Init Error:', err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
