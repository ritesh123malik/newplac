'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Trophy, 
    Target, 
    Users, 
    Brain, 
    Code, 
    BookOpen, 
    Terminal, 
    Globe, 
    Youtube, 
    Zap, 
    Sword, 
    ChevronDown, 
    CheckCircle2, 
    Flag, 
    ShieldCheck, 
    Cpu, 
    Network, 
    Binary, 
    Sigma,
    Layout as LayoutIcon,
    Timer,
    Flame,
    FileText
} from 'lucide-react';

const ICPC_ROADMAP = [
    {
        id: 'i-1',
        phase: '1',
        title: 'Individual Foundations',
        subtitle: 'Months 1-2 · Mastery of syntax & basic logic',
        duration: '8 Weeks',
        topics: [
            {
                title: 'Language Proficiency',
                items: ['C++ STL (vector, map, set, priority_queue)', 'Standard I/O vs Fast I/O', 'Debugging with gdb/assert', 'Modular Code Structure']
            },
            {
                title: 'The "Brute" Mindset',
                items: ['Recursion & Backtracking Patterns', 'Bit Manipulation Hacks', 'Complete Search techniques', 'Iterative vs Recursive']
            },
            {
                title: 'Initial Complexity',
                items: ['Big-O Analysis', 'Estimating ops per second (10^8)', 'Space-Time Tradeoffs', 'Memory limits (256MB/512MB)']
            }
        ]
    },
    {
        id: 'i-2',
        phase: '2',
        title: 'Core Algorithm Tracks',
        subtitle: 'Months 3-6 · Building the "Standard" library',
        duration: '16 Weeks',
        topics: [
            {
                title: 'Classic Graphs',
                items: ['BFS/DFS Applications', 'Dijkstra & Weighted Shortest Paths', 'Floyd-Warshall (APSP)', 'DSU & Kruskal/Prim (MST)']
            },
            {
                title: 'DP Foundations',
                items: ['Tabulation vs Memoization', 'Classic DP (LCS, LIS, Knapsack)', 'Interval DP basics', 'DP on Trees (LCA/Diameter)']
            },
            {
                title: 'Searching & Sorting',
                items: ['Binary Search on Answer', 'Two-pointer variants', 'Sliding Window techniques', 'Divide & Conquer paradigms']
            }
        ]
    },
    {
        id: 'i-3',
        phase: '3',
        title: 'Advanced Competitive Core',
        subtitle: 'Months 7-12 · Achieving 1900+ CF Elo level',
        duration: '24 Weeks',
        topics: [
            {
                title: 'Advanced Data Structures',
                items: ['Segment Trees (Lazy Prop)', 'Fenwick Trees (BIT) 2D', 'Sparse Table (RMQ)', 'Trie (Prefix/XOR)']
            },
            {
                title: 'Graph Specialists',
                items: ['SCC (Kosaraju/Tarjan)', 'Bridges & Articulation Points', 'Maximum Flow (Dinic)', 'Bipartite Matching (Kuhn)']
            },
            {
                title: 'Math & Strings',
                items: ['Euler Totient / CRT / Lucas', 'KMP / Z-Algorithm / Hashing', 'Suffix Automaton / Array', 'Matrix Exponentiation']
            }
        ]
    }
];

const TOPIC_MATRIX = [
    { name: 'DP with Bitmask', cat: 'Inter-Adv', status: 'Ready' },
    { name: 'Heavy-Light Decomp', cat: 'Advanced', status: 'Core' },
    { name: 'Centroid Decomp', cat: 'Advanced', status: 'Expert' },
    { name: 'Computational Geometry', cat: 'Inter-Adv', status: 'Specialist' },
    { name: 'Game Theory (Nim/SG)', cat: 'Inter', status: 'Essential' },
    { name: 'FFT / NTT', cat: 'Advanced', status: 'Math-Core' },
    { name: 'Max Flow Min Cut', cat: 'Advanced', status: 'Graph' },
    { name: 'Parallel Binary Search', cat: 'Advanced', status: 'Tech' }
];

const RESOURCES = [
    { name: 'Competitive Programming 4', type: 'Book', desc: 'The "Halim" bible. Essential for ICPC.', href: '#' },
    { name: 'CSES Problem Set', type: 'Platform', desc: '300 standardized CP problems for practice.', href: 'https://cses.fi' },
    { name: 'Codeforces Gym', type: 'Platform', desc: 'Training with real past ICPC Regional sets.', href: 'https://codeforces.com/gyms' },
    { name: 'Errichto (YouTube)', type: 'Video', desc: 'Top-tier tutorials on DP and contest logic.', href: '#' },
    { name: 'CP-Algorithms', type: 'Wiki', desc: 'Encyclopedic knowledge on implementations.', href: 'https://cp-algorithms.com' }
];

export default function ICPCNexusPage() {
    const [openStep, setOpenStep] = useState<string | null>('i-1');
    const [progress, setProgress] = useState<Record<string, boolean>>({});
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const saved = localStorage.getItem('icpc_progress');
        if (saved) setProgress(JSON.parse(saved));
    }, []);

    const toggleCheck = (id: string) => {
        const next = { ...progress, [id]: !progress[id] };
        setProgress(next);
        localStorage.setItem('icpc_progress', JSON.stringify(next));
    };

    const finishedCount = Object.values(progress).filter(v => v).length;
    const totalTopics = ICPC_ROADMAP.reduce((acc, p) => acc + p.topics.reduce((a, t) => a + t.items.length, 0), 0);
    const progressPct = isMounted ? Math.round((finishedCount / totalTopics) * 100) : 0;

    const strategies = [
        {
            title: 'Role Division',
            icon: <Users className="text-blue-400" size={24} />,
            desc: 'One Coder (fast implementation), one Mathematician (logic/derivations), one Strategist (problem reading/test cases).'
        },
        {
            title: '5-Hour Mock',
            icon: <Timer className="text-amber-400" size={24} />,
            desc: 'Simulate with 1 computer. Practice problem scanning (first 15m), parallel coding, and debugging offline on paper.'
        },
        {
            title: 'The Template Kit',
            icon: <FileText className="text-emerald-400" size={24} />,
            desc: 'Build a 20-25 page "Notebook" of battle-tested code for Geometry, Flow, and Advanced DS. Print it for contests!'
        },
        {
            title: 'Upsolving Culture',
            icon: <Flame className="text-rose-400" size={24} />,
            desc: 'Solve the first problem you failed in every contest. Never leave a contest without learning at least one new trick.'
        }
    ];

    if (!isMounted) return null;

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-yellow-500/30">
            <main className="pt-32 pb-20 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Section */}
                    <div className="relative mb-24 overflow-hidden rounded-[3rem] border border-white/5 bg-gradient-to-br from-yellow-900/20 via-black to-black p-12 md:p-24 text-center">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(250,204,21,0.1),transparent_50%)]" />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                                <Trophy size={12} className="text-yellow-500" /> Sector_ICPC_Nexus_v1.0
                            </div>
                            <h1 className="text-6xl md:text-9xl font-display font-black tracking-tighter leading-none mb-8">
                                THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-600">ICPC NEXUS.</span>
                            </h1>
                            <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl font-medium mb-12">
                                The ultimate field manual for competitive programming. From zero to World Finals – structured individually, mastered as a team.
                            </p>
                            
                            <div className="flex flex-wrap justify-center gap-6">
                                <div className="flex items-center gap-8 px-12 py-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                                    <div className="text-left">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-yellow-500 mb-1">Regional_Readiness</p>
                                        <div className="flex items-center gap-4">
                                            <div className="h-2 w-32 bg-white/5 rounded-full overflow-hidden">
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${progressPct}%` }}
                                                    className="h-full bg-yellow-500" 
                                                />
                                            </div>
                                            <span className="text-2xl font-black tabular-nums">{progressPct}%</span>
                                        </div>
                                    </div>
                                    <div className="w-[1px] h-12 bg-white/10" />
                                    <div className="text-right">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-1">Global_Rank</p>
                                        <p className="text-2xl font-black italic">CONTENDER</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Left Column: Individual Roadmap */}
                        <div className="lg:col-span-2 space-y-12">
                            <section>
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="text-3xl font-black uppercase tracking-tight">Zero-to-Hero_Path</h2>
                                    <span className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">Mastery_Arc_v1_</span>
                                </div>

                                <div className="space-y-4">
                                    {ICPC_ROADMAP.map((step) => (
                                        <div 
                                            key={step.id}
                                            className={`rounded-3xl border transition-all duration-300 ${openStep === step.id ? 'bg-white/[0.03] border-yellow-500/30' : 'bg-transparent border-white/5'}`}
                                        >
                                            <button 
                                                onClick={() => setOpenStep(openStep === step.id ? null : step.id)}
                                                className="w-full flex items-center gap-6 p-6 text-left"
                                            >
                                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-colors ${openStep === step.id ? 'bg-yellow-500 text-black shadow-[0_0_20px_rgba(250,204,21,0.3)]' : 'bg-white/5 text-gray-500'}`}>
                                                    {step.phase}
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="text-xl font-bold mb-1">{step.title}</h3>
                                                    <p className="text-sm text-gray-500 font-medium">{step.subtitle}</p>
                                                </div>
                                                <div className="flex flex-col items-end gap-2">
                                                    <span className="text-[10px] font-black bg-yellow-500/10 text-yellow-500 px-3 py-1 rounded-full">{step.duration}</span>
                                                    <ChevronDown className={`text-gray-600 transition-transform ${openStep === step.id ? 'rotate-180' : ''}`} />
                                                </div>
                                            </button>

                                            <AnimatePresence>
                                                {openStep === step.id && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        className="overflow-hidden border-t border-white/5"
                                                    >
                                                        <div className="p-8 grid md:grid-cols-3 gap-8">
                                                            {step.topics.map((topic, ti) => (
                                                                <div key={ti} className="space-y-4">
                                                                    <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-yellow-500/70">{topic.title}</h4>
                                                                    <div className="space-y-2">
                                                                        {topic.items.map((item, ii) => (
                                                                            <button 
                                                                                key={ii}
                                                                                onClick={() => toggleCheck(`${step.id}-${ti}-${ii}`)}
                                                                                className="group w-full flex items-center gap-3 text-left hover:text-white transition-colors"
                                                                            >
                                                                                <div className={`w-4 h-4 rounded border transition-colors flex items-center justify-center ${progress[`${step.id}-${ti}-${ii}`] ? 'bg-yellow-500 border-yellow-500' : 'border-white/10 group-hover:border-yellow-500/50'}`}>
                                                                                    {progress[`${step.id}-${ti}-${ii}`] && <CheckCircle2 size={12} className="text-black" />}
                                                                                </div>
                                                                                <span className={`text-[13px] font-medium leading-tight ${progress[`${step.id}-${ti}-${ii}`] ? 'text-gray-500' : 'text-gray-300'}`}>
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

                            {/* Team strategy Section */}
                            <section className="pt-8">
                                <h2 className="text-3xl font-black uppercase tracking-tight mb-8">Team_Strategy_Forge</h2>
                                <div className="grid md:grid-cols-2 gap-6">
                                    {strategies.map((strat, sidx) => (
                                        <div key={sidx} className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-yellow-500/20 transition-all group">
                                            <div className="mb-6 p-4 inline-flex rounded-2xl bg-white/5 group-hover:bg-yellow-500/10 transition-all">
                                                {strat.icon}
                                            </div>
                                            <h3 className="text-xl font-bold mb-3 group-hover:text-yellow-500 transition-colors">{strat.title}</h3>
                                            <p className="text-sm text-gray-500 leading-relaxed font-medium">
                                                {strat.desc}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Topic Matrix */}
                            <section className="pt-8">
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="text-3xl font-black uppercase tracking-tight">The_Topic_Matrix</h2>
                                    <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-400">
                                        Checklist_Status
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {TOPIC_MATRIX.map((topic, tidx) => (
                                        <div key={tidx} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all flex flex-col justify-between h-32">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">{topic.cat}</span>
                                                </div>
                                                <h4 className="text-xs font-bold leading-tight">{topic.name}</h4>
                                            </div>
                                            <div className="text-[9px] font-black uppercase tracking-widest text-yellow-500/50">{topic.status}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        {/* Right Column: Resources & Library */}
                        <div className="space-y-12">
                            <section>
                                <h3 className="text-xl font-black uppercase tracking-tight mb-8">Training_Vault</h3>
                                <div className="space-y-4">
                                    {RESOURCES.map((res, i) => (
                                        <a 
                                            key={i} 
                                            href={res.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-yellow-500/10 hover:border-yellow-500/30 transition-all group"
                                        >
                                            <div className="flex items-center gap-4 mb-3">
                                                <div className="p-2 bg-white/5 rounded-lg text-gray-400 group-hover:text-yellow-500 transition-colors">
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

                            <section className="p-8 rounded-[3rem] bg-gradient-to-br from-yellow-900/10 to-transparent border border-white/5">
                                <h3 className="text-xl font-black uppercase tracking-tight mb-6 flex items-center gap-3">
                                    <Binary size={20} className="text-yellow-500" /> Snippet_Library
                                </h3>
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Geometry_Prims</h4>
                                        <div className="p-4 bg-black/40 rounded-2xl border border-white/5 text-[10px] font-mono text-blue-400/80 leading-relaxed">
                                            struct Point {"{ double x, y; };"}<br/>
                                            double dist(Point a, Point b) {"{ ... }"}<br/>
                                            double cross_prod(...)
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Graph_Boilerplate</h4>
                                        <div className="p-4 bg-black/40 rounded-2xl border border-white/5 text-[10px] font-mono text-emerald-400/80 leading-relaxed">
                                            vector{"<int>"} adj[N];<br/>
                                            void dfs(int u, int p) {"{ ... }"}<br/>
                                            bool vis[N];
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t border-white/5">
                                        <button className="w-full py-4 bg-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                                            <ShieldCheck size={14} className="text-yellow-500" /> Verified_ICPC_Notebook
                                        </button>
                                    </div>
                                </div>
                            </section>

                            <section className="p-8 rounded-[3rem] bg-white/[0.02] border border-white/5 text-center">
                                <Flag size={32} className="mx-auto text-yellow-500 mb-6" />
                                <h3 className="text-xl font-black uppercase tracking-tight mb-4">World Finals_Bound?</h3>
                                <p className="text-xs text-gray-500 font-medium leading-relaxed mb-8">
                                    The journey is long, but the glory is eternal. Stay consistent, upsolve religiously, and build your team synergy.
                                </p>
                                <button className="w-full py-3 bg-yellow-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-yellow-500 transition-all text-black">
                                    Join_ICPC_Community
                                </button>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
