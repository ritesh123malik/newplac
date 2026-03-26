-- Migration: 20260324000000_code_duels.sql
-- Description: Create code_duels table for 1v1 competition and seed problems

INSERT INTO public.daily_challenge_pool (title, slug, difficulty, topic_tags, url, platform, xp_reward)
VALUES 
('Two Sum', 'two-sum', 'Easy', ARRAY['Array', 'Hash Table'], 'https://leetcode.com/problems/two-sum/', 'leetcode', 10),
('Reverse Linked List', 'reverse-linked-list', 'Easy', ARRAY['Linked List'], 'https://leetcode.com/problems/reverse-linked-list/', 'leetcode', 10),
('Maximum Subarray (Kadane)', 'maximum-subarray', 'Medium', ARRAY['Array', 'DP'], 'https://leetcode.com/problems/maximum-subarray/', 'leetcode', 20),
('Merge Intervals', 'merge-intervals', 'Medium', ARRAY['Array', 'Sorting'], 'https://leetcode.com/problems/merge-intervals/', 'leetcode', 20),
('LRU Cache', 'lru-cache', 'Hard', ARRAY['Design', 'Hash Table', 'Linked List'], 'https://leetcode.com/problems/lru-cache/', 'leetcode', 30),
('Next Permutation', 'next-permutation', 'Medium', ARRAY['Array', 'Two Pointers'], 'https://leetcode.com/problems/next-permutation/', 'leetcode', 20),
('Binary Exponentiation', 'binary-exponentiation', 'Medium', ARRAY['Math'], 'https://cp-algorithms.com/algebra/binary-exp.html', 'cp', 20),
('Sieve of Eratosthenes', 'sieve-of-eratosthenes', 'Easy', ARRAY['Math', 'Number Theory'], 'https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html', 'cp', 10),
('Longest Palindromic Substring', 'longest-palindromic-substring', 'Medium', ARRAY['String', 'DP'], 'https://leetcode.com/problems/longest-palindromic-substring/', 'leetcode', 20),
('Coin Change (DP)', 'coin-change', 'Medium', ARRAY['DP'], 'https://leetcode.com/problems/coin-change/', 'leetcode', 20),
('Sliding Window Maximum', 'sliding-window-maximum', 'Hard', ARRAY['Queue', 'Sliding Window'], 'https://leetcode.com/problems/sliding-window-maximum/', 'leetcode', 30),
('DFS Maze Solver', 'dfs-maze-solver', 'Medium', ARRAY['Graph', 'DFS'], 'https://cp-algorithms.com/graph/depth-first-search.html', 'cp', 20)
ON CONFLICT (slug) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.code_duels (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    room_code TEXT UNIQUE NOT NULL,
    player1_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    player2_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    current_problem_id UUID REFERENCES public.daily_challenge_pool(id) ON DELETE SET NULL,
    p1_score INTEGER DEFAULT 0,
    p2_score INTEGER DEFAULT 0,
    p1_last_submission TEXT,
    p2_last_submission TEXT,
    p1_last_correct BOOLEAN DEFAULT false,
    p2_last_correct BOOLEAN DEFAULT false,
    status TEXT DEFAULT 'waiting' CHECK (status IN ('waiting', 'active', 'finished')),
    winner_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE public.code_duels ENABLE ROW LEVEL SECURITY;

DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'duels_select') THEN
        CREATE POLICY duels_select ON public.code_duels FOR SELECT USING (true);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'duels_insert') THEN
        CREATE POLICY duels_insert ON public.code_duels FOR INSERT WITH CHECK (auth.uid() = player1_id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'duels_update') THEN
        CREATE POLICY duels_update ON public.code_duels FOR UPDATE USING (auth.uid() = player1_id OR auth.uid() = player2_id);
    END IF;
END $$;

-- Trigger to update updated_at
CREATE TRIGGER duels_updated_at BEFORE UPDATE ON public.code_duels
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
