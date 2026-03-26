import { createClient } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';

export interface Duel {
    id: string;
    room_code: string;
    player1_id: string;
    player2_id?: string;
    current_problem_id?: string;
    p1_score: number;
    p2_score: number;
    status: 'waiting' | 'active' | 'finished';
    winner_id?: string;
    p1_last_correct: boolean;
    p2_last_correct: boolean;
}

export async function createDuel(userId: string, roomCode: string) {
    // Use admin client for creation to bypass potential RLS/session latency issues
    // during initial room setup. We already verify the user in the API route.
    const { data, error } = await supabaseAdmin
        .from('code_duels')
        .insert({
            room_code: roomCode,
            player1_id: userId,
            status: 'waiting'
        })
        .select()
        .single();
    if (error) {
        console.error('Service: createDuel Error:', error);
        throw error;
    }
    return data;
}

export async function joinDuel(userId: string, roomCode: string) {
    const supabase = await createClient();
    // Check if room exists and is waiting
    const { data: duel, error: fetchError } = await supabase
        .from('code_duels')
        .select('*')
        .eq('room_code', roomCode)
        .single();
    
    if (fetchError || !duel) throw new Error('Room not found');
    if (duel.player1_id === userId) return duel; // Already in
    if (duel.player2_id && duel.player2_id !== userId) throw new Error('Room full');

    const { data, error } = await supabase
        .from('code_duels')
        .update({
            player2_id: userId
        })
        .eq('id', duel.id)
        .select()
        .single();
    
    if (error) throw error;
    return data;
}

export async function startDuel(duelId: string, filters?: { difficulty?: string; category?: string }) {
    const supabase = await createClient();
    
    // Get a random problem from the pool with optional filters
    let query = supabase.from('daily_challenge_pool').select('id');
    
    if (filters?.difficulty) {
        query = query.eq('difficulty', filters.difficulty);
    }
    if (filters?.category) {
        // category is an array in daily_challenge_pool
        query = query.contains('topic_tags', [filters.category]);
    }

    const { data: problems, error: probError } = await query;
    
    if (probError || !problems.length) throw new Error('No problems available');
    const randomProb = problems[Math.floor(Math.random() * problems.length)];

    const { data, error } = await supabase
        .from('code_duels')
        .update({
            status: 'active',
            current_problem_id: randomProb.id,
            p1_score: 0,
            p2_score: 0,
            p1_last_correct: false,
            p2_last_correct: false
        })
        .eq('id', duelId)
        .select()
        .single();
    
    if (error) throw error;
    return data;
}

export async function submitSolution(duelId: string, userId: string, isCorrect: boolean) {
    const supabase = await createClient();
    const { data: duel, error: fetchError } = await supabase
        .from('code_duels')
        .select('*')
        .eq('id', duelId)
        .single();
    
    if (fetchError || !duel) throw new Error('Duel not found');

    const isP1 = duel.player1_id === userId;
    const updateData: any = {};
    
    if (isP1) {
        updateData.p1_last_correct = isCorrect;
    } else {
        updateData.p2_last_correct = isCorrect;
    }

    const { data, error } = await supabase
        .from('code_duels')
        .update(updateData)
        .eq('id', duelId)
        .select()
        .single();
    
    if (error) throw error;

    // Check if both have submitted (this is a bit simplified, usually you'd check if both flags changed in the same round)
    // For a real 1v1, we might need a more robust round-tracking mechanism.
    // For now, let's just update and let the frontend handle the "Resolve Round" logic if needed,
    // or we can resolve it here if both are set.
    
    return data;
}

export async function resolveRound(duelId: string) {
    const supabase = await createClient();
    const { data: duel, error: fetchError } = await supabase
        .from('code_duels')
        .select('*, p1_last_correct, p2_last_correct')
        .eq('id', duelId)
        .single();
    
    if (fetchError || !duel) throw new Error('Duel not found');

    let p1_inc = 0;
    let p2_inc = 0;

    if (duel.p1_last_correct && !duel.p2_last_correct) p1_inc = 1;
    else if (!duel.p1_last_correct && duel.p2_last_correct) p2_inc = 1;

    const newP1Score = duel.p1_score + p1_inc;
    const newP2Score = duel.p2_score + p2_inc;

    const updateData: any = {
        p1_score: newP1Score,
        p2_score: newP2Score,
        p1_last_correct: false,
        p2_last_correct: false
    };

    if (newP1Score >= 3) {
        updateData.status = 'finished';
        updateData.winner_id = duel.player1_id;
    } else if (newP2Score >= 3) {
        updateData.status = 'finished';
        updateData.winner_id = duel.player2_id;
    } else {
        // Pick next problem
        const { data: problems } = await supabase.from('daily_challenge_pool').select('id');
        const randomProb = problems![Math.floor(Math.random() * problems!.length)];
        updateData.current_problem_id = randomProb.id;
    }

    const { data, error } = await supabase
        .from('code_duels')
        .update(updateData)
        .eq('id', duelId)
        .select()
        .single();
    
    if (error) throw error;
    return data;
}

export function judgeSub(problemSlug: string, answer: string): boolean {
    const ans = answer.toLowerCase();
    switch (problemSlug) {
        case 'two-sum': return ans.includes("hashmap") || ans.includes("dictionary") || ans.includes("two pointers");
        case 'reverse-linked-list': return ans.includes("prev") && (ans.includes("next") || ans.includes("recurs"));
        case 'maximum-subarray': return ans.includes("kadane") || (ans.includes("max_ending") && ans.includes("max_so_far"));
        case 'merge-intervals': return ans.includes("sort") && (ans.includes("merge") || ans.includes("overlap"));
        case 'lru-cache': return ans.includes("hashmap") && ans.includes("doubly linked list");
        case 'next-permutation': return ans.includes("pivot") && ans.includes("reverse");
        case 'binary-exponentiation': return ans.includes("exponent") && (ans.includes("binary") || ans.includes("power"));
        case 'sieve-of-eratosthenes': return ans.includes("sieve") || (ans.includes("boolean array") && ans.includes("prime"));
        case 'longest-palindromic-substring': return ans.includes("expand") && (ans.includes("center") || ans.includes("palindrome"));
        case 'coin-change': return ans.includes("dp") && (ans.includes("coin") || ans.includes("amount"));
        case 'sliding-window-maximum': return ans.includes("deque") || (ans.includes("monotonic") && ans.includes("queue"));
        case 'dfs-maze-solver': return ans.includes("dfs") || (ans.includes("backtrack") && ans.includes("visited"));
        default: return false;
    }
}
