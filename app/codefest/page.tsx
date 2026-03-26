'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Terminal, 
    Cpu, 
    Flame, 
    Trophy, 
    ArrowRight, 
    Code, 
    Database, 
    GitBranch, 
    Brain,
    Zap,
    Sword,
    BookOpen,
    Youtube,
    Globe,
    FileText,
    ChevronDown,
    CheckCircle2,
    Lock
} from 'lucide-react';
import { useRouter } from 'next/navigation';

// --- DATA STRUCTURES ---

const ROADMAP = [
    {
        id: 'f-1',
        phase: '1',
        title: 'Foundations — Language & Basics',
        subtitle: 'Beginner · Build your programming base',
        duration: '3–4 Weeks',
        topics: [
            {
                title: 'Language Setup',
                items: ['C++ STL (vector, map, set)', 'Python High-Perf tricks', 'Fast I/O methods', 'Recursion & Pointers']
            },
            {
                title: 'Math Foundations',
                items: ['Modular Arithmetic', 'Euclidean GCD/LCM', 'Sieve of Eratosthenes', 'Fast Exponentiation']
            },
            {
                title: 'Complexity',
                items: ['Big-O Notation', 'Time-Space Trade-offs', 'Recursion Trees', 'Loop Analysis']
            }
        ]
    },
    {
        id: 'f-2',
        phase: '2',
        title: 'Core Algorithms & Problem Solving',
        subtitle: 'Intermediate · Pattern matching & intuition',
        duration: '4–5 Weeks',
        topics: [
            {
                title: 'Searching & Sorting',
                items: ['Binary Search (Variants)', 'Merge/Quick Sort', 'Two Pointers', 'Sliding Window']
            },
            {
                title: 'Trees & Graphs',
                items: ['DFS/BFS Traversals', 'BST Operations', 'LCA & Diameter', 'Dijkstra Basics']
            },
            {
                title: 'Greedy Strategy',
                items: ['Activity Selection', 'Huffman Coding', 'Interval Scheduling', 'Kruskal/Prim (MST)']
            }
        ]
    },
    {
        id: 'f-3',
        phase: '3',
        title: 'Dynamic Programming & Advanced DS',
        subtitle: 'Advanced · High-scoring contest gear',
        duration: '4–5 Weeks',
        topics: [
            {
                title: 'DP Patterns',
                items: ['LIS/LCS Patterns', 'Knapsack Variants', 'Interval/Bitmask DP', 'DP on Trees']
            },
            {
                title: 'Advanced DS',
                items: ['Segment Trees (Lazy)', 'Fenwick Trees (BIT)', 'Trie (Prefix)', 'Sqrt Decomposition']
            },
            {
                title: 'Advanced Graphs',
                items: ['SCC (Tarjan)', 'Articulation Points', 'Max Flow (Ford-Fulkerson)', 'Bipartite Matching']
            }
        ]
    },
    {
        id: 'f-4',
        phase: '4',
        title: 'Expert Strategy & Mock Simulation',
        subtitle: 'Expert · Winning contests consistently',
        duration: '2 Weeks',
        topics: [
            {
                title: 'Contest Strategy',
                items: ['Problem Scanning (5m)', 'Difficulty Sorting', 'Partial Scoring Hacks', 'Time Management']
            },
            {
                title: 'String Algos',
                items: ['KMP Matching', 'Z-Algorithm', 'Rabin-Karp Hashing', 'Suffix Array']
            },
            {
                title: 'Template Kit',
                items: ['Modular Arithmetic Macros', 'DSU Template', 'Matrix Exponentiation', 'Fast I/O Boilerplate']
            }
        ]
    }
];

const QUESTIONS = {
    easy: [
        { title: 'Two Sum', cat: 'Hash Map', hint: 'Use a hash map to store seen values. Check (target - x) in O(1).' },
        { title: 'Reverse Linked List', cat: 'Linked List', hint: 'Three pointers (prev, curr, next). Reverse links in O(n).' },
        { title: 'Valid Parentheses', cat: 'Stack', hint: 'Push opening, pop on closing if top matches. Stack must be empty.' },
        { title: 'Fibonacci (DP)', cat: 'Recursion/DP', hint: 'Memoize results in an array. fib(n) = fib(n-1) + fib(n-2).' },
        { title: 'Sieve of Eratosthenes', cat: 'Math', hint: 'Mark multiples of each prime. Efficient for prime queries.' }
    ],
    medium: [
        { title: 'LIS (O(n log n))', cat: 'DP/BS', hint: 'Use binary search for the "tails" array instead of O(n^2) DP.' },
        { title: 'Number of Islands', cat: 'BFS/DFS', hint: 'Find 1, mark connected 1s as visited. Increment count.' },
        { title: '0/1 Knapsack', cat: 'DP', hint: 'dp[i][w] = max(include, exclude). Space optimize to O(W).' },
        { title: 'Dijkstra', cat: 'Graph', hint: 'Min-priority queue. Relax edges until all nodes visited.' },
        { title: 'Merge Intervals', cat: 'Sorting', hint: 'Sort by start time. Merge if curr.start <= last.end.' }
    ],
    hard: [
        { title: 'Segment Tree (Lazy)', cat: 'Adv DS', hint: 'Propagate updates only when range query touches node.' },
        { title: 'Bitmask DP (TSP)', cat: 'DP', hint: 'dp[mask][last] = min cost to visit nodes in mask.' },
        { title: 'SCC (Tarjan)', cat: 'Graph', hint: 'DFS + discovery/low-link times. Form SCCs when low == disc.' },
        { title: 'KMP Algorithm', cat: 'String', hint: 'Build Pi table. On mismatch, j = pi[j-1]. No reset.' },
        { title: 'Max Flow', cat: 'Graph', hint: 'Edmonds-Karp (BFS) to find augmenting paths in residual graph.' }
    ]
};

const RESOURCES = [
    { name: 'CP3 (Halim)', type: 'Book', desc: 'The absolute bible of competitive programming.', href: '#' },
    { name: 'CLRS (Cormen)', type: 'Book', desc: 'Deep theoretical foundation for algorithms.', href: '#' },
    { name: 'Codeforces', type: 'Platform', desc: 'Best contest platform (Div 2/3 rounds).', href: 'https://codeforces.com' },
    { name: 'CSES Problem Set', type: 'Platform', desc: '300 hand-picked CP problems.', href: 'https://cses.fi' },
    { name: 'Errichto (YouTube)', type: 'Video', desc: 'Expert DP and contest strategy guides.', href: '#' },
    { name: 'CP-Algorithms', type: 'Resource', desc: 'Encyclopedia of algorithm implementations.', href: 'https://cp-algorithms.com' }
];

export default function CodefestPage() {
    const router = useRouter();
    const [openPhase, setOpenPhase] = useState<string | null>('f-1');
    const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
    const [progress, setProgress] = useState<Record<string, boolean>>({});

    useEffect(() => {
        const saved = localStorage.getItem('codefest_progress');
        if (saved) setProgress(JSON.parse(saved));
    }, []);

    const toggleProgress = (id: string) => {
        const newProgress = { ...progress, [id]: !progress[id] };
        setProgress(newProgress);
        localStorage.setItem('codefest_progress', JSON.stringify(newProgress));
    };

    const calculatedProgress = (ROADMAP.reduce((acc, phase) => acc + phase.topics.length, 0));
    const finishedCount = Object.values(progress).filter(v => v).length;
    const progressPct = Math.round((finishedCount / (ROADMAP.length * 3)) * 100);

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-blue-500/30">
            <main className="pt-32 pb-20 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Section */}
                    <div className="relative mb-24 overflow-hidden rounded-[3rem] border border-white/5 bg-gradient-to-br from-blue-900/20 via-black to-black p-12 md:p-24 text-center">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                                <Zap size={12} className="fill-blue-400" /> Sector_Codefest_Beta_v2.0
                            </div>
                            <h1 className="text-6xl md:text-9xl font-display font-black tracking-tighter leading-none mb-8">
                                THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-600">CODEFEST.</span>
                            </h1>
                            <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl font-medium mb-12">
                                Deep-tech preparation for competitive programming and big-tech Online Assessments. Built specifically for LNMIITians chasing elite placements.
                            </p>
                            
                            <div className="flex flex-wrap justify-center gap-6">
                                <div className="flex items-center gap-8 px-12 py-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                                    <div className="text-left">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-1">Overall_Progress</p>
                                        <div className="flex items-center gap-4">
                                            <div className="h-2 w-32 bg-white/5 rounded-full overflow-hidden">
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${progressPct}%` }}
                                                    className="h-full bg-blue-500" 
                                                />
                                            </div>
                                            <span className="text-2xl font-black tabular-nums">{progressPct}%</span>
                                        </div>
                                    </div>
                                    <div className="w-[1px] h-12 bg-white/10" />
                                    <div className="text-right">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-orange-500 mb-1">Combat_Rank</p>
                                        <p className="text-2xl font-black">LEGENDARY</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Left Column: Roadmap */}
                        <div className="lg:col-span-2 space-y-12">
                            <section>
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="text-3xl font-black uppercase tracking-tight">Phase_Roadmap</h2>
                                    <span className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">Select phase to expand_</span>
                                </div>

                                <div className="space-y-4">
                                    {ROADMAP.map((phase) => (
                                        <div 
                                            key={phase.id}
                                            className={`rounded-3xl border transition-all duration-300 ${openPhase === phase.id ? 'bg-white/[0.03] border-blue-500/30' : 'bg-transparent border-white/5'}`}
                                        >
                                            <button 
                                                onClick={() => setOpenPhase(openPhase === phase.id ? null : phase.id)}
                                                className="w-full flex items-center gap-6 p-6 text-left"
                                            >
                                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-colors ${openPhase === phase.id ? 'bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'bg-white/5 text-gray-500'}`}>
                                                    {phase.phase}
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="text-xl font-bold mb-1">{phase.title}</h3>
                                                    <p className="text-sm text-gray-500 font-medium">{phase.subtitle}</p>
                                                </div>
                                                <div className="flex flex-col items-end gap-2">
                                                    <span className="text-[10px] font-black bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full">{phase.duration}</span>
                                                    <ChevronDown className={`text-gray-600 transition-transform ${openPhase === phase.id ? 'rotate-180' : ''}`} />
                                                </div>
                                            </button>

                                            <AnimatePresence>
                                                {openPhase === phase.id && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        className="overflow-hidden border-t border-white/5"
                                                    >
                                                        <div className="p-8 grid md:grid-cols-3 gap-8">
                                                            {phase.topics.map((topic, ti) => (
                                                                <div key={ti} className="space-y-4">
                                                                    <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-blue-500/70">{topic.title}</h4>
                                                                    <div className="space-y-2">
                                                                        {topic.items.map((item, ii) => (
                                                                            <button 
                                                                                key={ii}
                                                                                onClick={() => toggleProgress(`${phase.id}-${ti}-${ii}`)}
                                                                                className="group w-full flex items-center gap-3 text-left hover:text-white transition-colors"
                                                                            >
                                                                                <div className={`w-4 h-4 rounded border transition-colors flex items-center justify-center ${progress[`${phase.id}-${ti}-${ii}`] ? 'bg-blue-500 border-blue-500' : 'border-white/10 group-hover:border-blue-500/50'}`}>
                                                                                    {progress[`${phase.id}-${ti}-${ii}`] && <CheckCircle2 size={12} className="text-white" />}
                                                                                </div>
                                                                                <span className={`text-[13px] font-medium leading-tight ${progress[`${phase.id}-${ti}-${ii}`] ? 'text-gray-500' : 'text-gray-300'}`}>
                                                                                    {item}
                                                                                </span>
                                                                            </button>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Question Bank */}
                            <section className="pt-8">
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="text-3xl font-black uppercase tracking-tight">The_Combat_Bank</h2>
                                    <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5">
                                        {(['easy', 'medium', 'hard'] as const).map((lvl) => (
                                            <button
                                                key={lvl}
                                                onClick={() => setDifficulty(lvl)}
                                                className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${difficulty === lvl ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-white'}`}
                                            >
                                                {lvl}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid gap-3">
                                    {QUESTIONS[difficulty].map((q, i) => (
                                        <div key={i} className="group p-6 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-blue-500/30 transition-all">
                                            <div className="flex items-start justify-between gap-6">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${difficulty === 'easy' ? 'bg-emerald-500/10 text-emerald-400' : difficulty === 'medium' ? 'bg-orange-500/10 text-orange-400' : 'bg-rose-500/10 text-rose-400'}`}>
                                                            {difficulty.toUpperCase()}
                                                        </span>
                                                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{q.cat}</span>
                                                    </div>
                                                    <h3 className="text-lg font-bold group-hover:text-blue-400 transition-colors">{q.title}</h3>
                                                    <p className="text-xs text-gray-500 font-medium mt-2 leading-relaxed italic opacity-0 group-hover:opacity-100 transition-opacity">
                                                        💡 {q.hint}
                                                    </p>
                                                </div>
                                                <button className="p-3 bg-white/5 rounded-xl text-blue-500 hover:bg-blue-500 hover:text-white transition-all">
                                                    <Sword size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        {/* Right Column: Library & Cheatsheet */}
                        <div className="space-y-12">
                            <section>
                                <h3 className="text-xl font-black uppercase tracking-tight mb-8">The_Central_Library</h3>
                                <div className="space-y-4">
                                    {RESOURCES.map((res, i) => (
                                        <a 
                                            key={i} 
                                            href={res.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-blue-500/10 hover:border-blue-500/30 transition-all group"
                                        >
                                            <div className="flex items-center gap-4 mb-3">
                                                <div className="p-2 bg-white/5 rounded-lg text-gray-400 group-hover:text-blue-400 transition-colors">
                                                    {res.type === 'Book' ? <BookOpen size={16} /> : res.type === 'Platform' ? <Globe size={16} /> : <Youtube size={16} />}
                                                </div>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{res.type}</span>
                                            </div>
                                            <h4 className="font-bold mb-1">{res.name}</h4>
                                            <p className="text-xs text-gray-500 font-medium leading-relaxed">{res.desc}</p>
                                        </a>
                                    ))}
                                </div>
                            </section>

                            <section className="p-8 rounded-[3rem] bg-gradient-to-br from-indigo-900/10 to-blue-900/10 border border-white/5">
                                <h3 className="text-xl font-black uppercase tracking-tight mb-6">Combat_Cheatsheet</h3>
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Complexity_Scale</h4>
                                        <div className="text-[11px] font-mono space-y-1 text-gray-400">
                                            <p><span className="text-blue-400">N ≤ 20:</span> O(2^N) Bitmask DP</p>
                                            <p><span className="text-blue-400">N ≤ 500:</span> O(N^3) Floyd Warshall</p>
                                            <p><span className="text-blue-400">N ≤ 5000:</span> O(N^2) Simple DP</p>
                                            <p><span className="text-blue-400">N ≤ 1e6:</span> O(N log N) Sort/BS</p>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Modern_C++_Macros</h4>
                                        <div className="p-4 bg-black/40 rounded-2xl border border-white/5 text-[10px] font-mono text-emerald-400/80">
                                            #define all(x) x.begin(), x.end()<br/>
                                            #define sz(x) (int)x.size()<br/>
                                            using ll = long long;
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t border-white/5">
                                        <button className="w-full py-4 bg-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                                            <FileText size={14} /> Download_Full_PDF
                                        </button>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
