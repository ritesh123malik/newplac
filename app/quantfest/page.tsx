'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Calculator, 
    Brain, 
    BarChart3, 
    Timer, 
    ArrowRight, 
    Target,
    Zap,
    Sigma,
    TrendingUp,
    Binary,
    ChevronDown,
    CheckCircle2,
    BookOpen,
    Youtube,
    Globe,
    FileText,
    Hash
} from 'lucide-react';
import { useRouter } from 'next/navigation';

// --- DATA STRUCTURES ---

const QUANT_ROADMAP = [
    {
        id: 'q-1',
        phase: '1',
        title: 'Arithmetic Fundamentals',
        subtitle: 'Beginner · Speed, accuracy & mental math',
        duration: '2–3 Weeks',
        topics: [
            {
                title: 'Number Systems',
                items: ['LCM & HCF Methods', 'Divisibility Rules', 'Unit Digit Cyclicity', 'Remainder Theorems']
            },
            {
                title: 'Business Math',
                items: ['Percentage Change', 'Profit, Loss & Discount', 'Successive Changes', 'Marked Price Hacks']
            },
            {
                title: 'Tempo & Logic',
                items: ['Time & Work (LCM method)', 'Pipes & Cisterns', 'Speed-Distance-Time', 'Relative Speed (Trains)']
            }
        ]
    },
    {
        id: 'q-2',
        phase: '2',
        title: 'Algebra & Advanced Arithmetic',
        subtitle: 'Intermediate · Equations & logical flows',
        duration: '3–4 Weeks',
        topics: [
            {
                title: 'Interest & Growth',
                items: ['SI & CI Formulae', 'Compounding Variations', 'Effective Rate of Interest', 'Installments']
            },
            {
                title: 'Ratio & Mixture',
                items: ['Ratio & Proportion', 'Partnership Weights', 'Alligation Rule', 'Mixture Replacement']
            },
            {
                title: 'Analytic Means',
                items: ['Weighted Averages', 'Age-based Equations', 'Linear Equations', 'AM-GM Inequality']
            }
        ]
    },
    {
        id: 'q-3',
        phase: '3',
        title: 'Probability, P&C & Statistics',
        subtitle: 'Advanced · High-weightage "Quantfest" cores',
        duration: '3–4 Weeks',
        topics: [
            {
                title: 'Combinatorics',
                items: ['nPr & nCr logic', 'Circular Arrangements', 'Identical Objects', 'Derangements']
            },
            {
                title: 'Probability',
                items: ['Classical Probability', 'Conditional (Bayes)', 'Expected Values', 'Independent Events']
            },
            {
                title: 'Geometry & Stats',
                items: ['Mensuration 2D/3D', 'Mean/Median/Mode', 'Variance & SD', 'Coordinate Basics']
            }
        ]
    },
    {
        id: 'q-4',
        phase: '4',
        title: 'DI, Reasoning & Puzzle Mastery',
        subtitle: 'Expert · Maximum score extraction',
        duration: '2 Weeks',
        topics: [
            {
                title: 'Data Interpretation',
                items: ['Table & Bar Charts', 'Line & Pie Graphs', 'Caselet DI (Textual)', 'DI Approximation']
            },
            {
                title: 'Logical Reasoning',
                items: ['Seating Arrangements', 'Blood Relation Schemas', 'Syllogisms (Venn)', 'Coding-Decoding']
            },
            {
                title: 'Test Strategy',
                items: ['Vedic Mental Math', 'Fraction-to-Percent Table', 'Option Elimination', 'Time-per-Question']
            }
        ]
    }
];

const QUANT_QUESTIONS = {
    easy: [
        { title: 'Train Speed', cat: 'SDT', hint: 'Speed = Distance/Time. Convert m/s to km/h by multiplying 18/5.' },
        { title: 'Work Efficiency', cat: 'Time & Work', hint: 'Total Work = Persons × Days. Use M1D1 = M2D2.' },
        { title: 'Basic SI', cat: 'Interest', hint: 'SI = PRT/100. Amount = Principal + SI.' },
        { title: 'Dice Probability', cat: 'Probability', hint: 'Favorable/Total. Total cases for 2 dice = 36.' },
        { title: 'Unit Digit of 7^45', cat: 'Numbers', hint: '7 cyclicity is 4. 45 mod 4 = 1. So unit digit is 7.' }
    ],
    medium: [
        { title: 'CI Compounding', cat: 'Interest', hint: 'For half-yearly, R = R/2 and Time = 2T. Use (1 + R/100)^n.' },
        { title: 'Circular Seating', cat: 'P&C', hint: 'Arranging n people in circle is (n-1)!. Handle constraints first.' },
        { title: 'Milk-Water Mixture', cat: 'Alligation', hint: 'Set up ratio equation or use alligation cross for quick solve.' },
        { title: 'Expected Value', cat: 'Probability', hint: 'E(X) = Σ (x_i * P(x_i)). Sum of products of outcomes and probs.' },
        { title: 'Boat & Stream', cat: 'SDT', hint: 'Upstream = u-v, Downstream = u+v. Boat speed = (D+U)/2.' }
    ],
    hard: [
        { title: 'Bayes Theorem Application', cat: 'Probability', hint: 'Find total probability first, then specific posterior prob.' },
        { title: 'Repetitive Permutation', cat: 'P&C', hint: 'Total! / (Repeated_1! * Repeated_2!). Handle multi-set constraints.' },
        { title: 'Alternate Work Pattern', cat: 'Time & Work', hint: 'Find work in 1 cycle (e.g. 2 days). Count full cycles.' },
        { title: 'Last Two Digits', cat: 'Numbers', hint: 'Find remainder when divided by 100. Use binomial or Euler.' },
        { title: 'DI Caselet Mastery', cat: 'DI', hint: 'Convert text to a table/Venn first. Don\'t answer before structuring.' }
    ]
};

const QUANT_RESOURCES = [
    { name: 'R.S. Aggarwal (Quant)', type: 'Book', desc: 'The gold standard for beginner to intermediate aptitude.', href: '#' },
    { name: 'Arun Sharma (CAT)', type: 'Book', desc: 'High-level logical and quantitative reasoning.', href: '#' },
    { name: 'IndiaBix', type: 'Platform', desc: 'Unlimited topic-wise free practice questions.', href: 'https://indiabix.com' },
    { name: 'Abhinay Maths (YouTube)', type: 'Video', desc: 'Best shortcut tricks for arithmetic and algebra.', href: '#' },
    { name: 'Brilliant.org (Logic)', type: 'Resource', desc: 'Interactive visual logic and probability trainer.', href: '#' }
];

export default function QuantfestPage() {
    const router = useRouter();
    const [openPhase, setOpenPhase] = useState<string | null>('q-1');
    const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
    const [progress, setProgress] = useState<Record<string, boolean>>({});

    useEffect(() => {
        const saved = localStorage.getItem('quantfest_progress');
        if (saved) setProgress(JSON.parse(saved));
    }, []);

    const toggleProgress = (id: string) => {
        const newProgress = { ...progress, [id]: !progress[id] };
        setProgress(newProgress);
        localStorage.setItem('quantfest_progress', JSON.stringify(newProgress));
    };

    const finishedCount = Object.values(progress).filter(v => v).length;
    const progressPct = Math.round((finishedCount / (QUANT_ROADMAP.length * 3)) * 100);

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-amber-500/30">
            <main className="pt-32 pb-20 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Section */}
                    <div className="relative mb-24 overflow-hidden rounded-[3rem] border border-white/5 bg-gradient-to-br from-amber-900/20 via-black to-black p-12 md:p-24 text-center">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.1),transparent_50%)]" />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                                <Sigma size={12} className="text-amber-500" /> Sector_Quantfest_v2.0
                            </div>
                            <h1 className="text-6xl md:text-9xl font-display font-black tracking-tighter leading-none mb-8">
                                THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-600">QUANTFEST.</span>
                            </h1>
                            <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl font-medium mb-12">
                                Mastering the mathematical and logical side of placements. From speed arithmetic to high-level probability for finance roles.
                            </p>
                            
                            <div className="flex flex-wrap justify-center gap-6">
                                <div className="flex items-center gap-8 px-12 py-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                                    <div className="text-left">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-amber-500 mb-1">Aptitude_Progress</p>
                                        <div className="flex items-center gap-4">
                                            <div className="h-2 w-32 bg-white/5 rounded-full overflow-hidden">
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${progressPct}%` }}
                                                    className="h-full bg-amber-500" 
                                                />
                                            </div>
                                            <span className="text-2xl font-black tabular-nums">{progressPct}%</span>
                                        </div>
                                    </div>
                                    <div className="w-[1px] h-12 bg-white/10" />
                                    <div className="text-right">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-emerald-500 mb-1">Logic_Score</p>
                                        <p className="text-2xl font-black">SUPERIOR</p>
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
                                    <h2 className="text-3xl font-black uppercase tracking-tight">Logic_Path</h2>
                                    <span className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">Select track to focus_</span>
                                </div>

                                <div className="space-y-4">
                                    {QUANT_ROADMAP.map((phase) => (
                                        <div 
                                            key={phase.id}
                                            className={`rounded-3xl border transition-all duration-300 ${openPhase === phase.id ? 'bg-white/[0.03] border-amber-500/30' : 'bg-transparent border-white/5'}`}
                                        >
                                            <button 
                                                onClick={() => setOpenPhase(openPhase === phase.id ? null : phase.id)}
                                                className="w-full flex items-center gap-6 p-6 text-left"
                                            >
                                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-colors ${openPhase === phase.id ? 'bg-amber-500 text-white shadow-[0_0_20px_rgba(245,158,11,0.3)]' : 'bg-white/5 text-gray-500'}`}>
                                                    {phase.phase}
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="text-xl font-bold mb-1">{phase.title}</h3>
                                                    <p className="text-sm text-gray-500 font-medium">{phase.subtitle}</p>
                                                </div>
                                                <div className="flex flex-col items-end gap-2">
                                                    <span className="text-[10px] font-black bg-amber-500/10 text-amber-400 px-3 py-1 rounded-full">{phase.duration}</span>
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
                                                                    <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-500/70">{topic.title}</h4>
                                                                    <div className="space-y-2">
                                                                        {topic.items.map((item, ii) => (
                                                                            <button 
                                                                                key={ii}
                                                                                onClick={() => toggleProgress(`${phase.id}-${ti}-${ii}`)}
                                                                                className="group w-full flex items-center gap-3 text-left hover:text-white transition-colors"
                                                                            >
                                                                                <div className={`w-4 h-4 rounded border transition-colors flex items-center justify-center ${progress[`${phase.id}-${ti}-${ii}`] ? 'bg-amber-500 border-amber-500' : 'border-white/10 group-hover:border-amber-500/50'}`}>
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
                                    <h2 className="text-3xl font-black uppercase tracking-tight">The_Aptitude_Forge</h2>
                                    <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5">
                                        {(['easy', 'medium', 'hard'] as const).map((lvl) => (
                                            <button
                                                key={lvl}
                                                onClick={() => setDifficulty(lvl)}
                                                className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${difficulty === lvl ? 'bg-amber-600 text-white' : 'text-gray-500 hover:text-white'}`}
                                            >
                                                {lvl}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid gap-3">
                                    {QUANT_QUESTIONS[difficulty].map((q, i) => (
                                        <div key={i} className="group p-6 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-amber-500/30 transition-all">
                                            <div className="flex items-start justify-between gap-6">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${difficulty === 'easy' ? 'bg-emerald-500/10 text-emerald-400' : difficulty === 'medium' ? 'bg-orange-500/10 text-orange-400' : 'bg-rose-500/10 text-rose-400'}`}>
                                                            {difficulty.toUpperCase()}
                                                        </span>
                                                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{q.cat}</span>
                                                    </div>
                                                    <h3 className="text-lg font-bold group-hover:text-amber-500 transition-colors">{q.title}</h3>
                                                    <p className="text-xs text-gray-500 font-medium mt-2 leading-relaxed italic opacity-0 group-hover:opacity-100 transition-opacity">
                                                        💡 {q.hint}
                                                    </p>
                                                </div>
                                                <button className="p-3 bg-white/5 rounded-xl text-amber-500 hover:bg-amber-500 hover:text-white transition-all">
                                                    <Target size={18} />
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
                                <h3 className="text-xl font-black uppercase tracking-tight mb-8">The_Quant_Stack</h3>
                                <div className="space-y-4">
                                    {QUANT_RESOURCES.map((res, i) => (
                                        <a 
                                            key={i} 
                                            href={res.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-amber-500/10 hover:border-amber-500/30 transition-all group"
                                        >
                                            <div className="flex items-center gap-4 mb-3">
                                                <div className="p-2 bg-white/5 rounded-lg text-gray-400 group-hover:text-amber-400 transition-colors">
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

                            <section className="p-8 rounded-[3rem] bg-gradient-to-br from-amber-900/10 to-orange-900/10 border border-white/5">
                                <h3 className="text-xl font-black uppercase tracking-tight mb-6">Quant_Cheatsheet</h3>
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <h4 className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Mental_Math_Hacks</h4>
                                        <div className="text-[11px] font-mono space-y-2 text-gray-400">
                                            <p><span className="text-amber-400">× 11:</span> Split digits, add middle (25×11 = 275)</p>
                                            <p><span className="text-amber-400">1/8:</span> 12.5% | <span className="text-amber-400">1/7:</span> 14.28%</p>
                                            <p><span className="text-amber-400">% Chg:</span> (New-Old)/Old * 100</p>
                                            <p><span className="text-amber-400">a²-b²:</span> (a+b)(a-b) Factorization</p>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Key_Formulae</h4>
                                        <div className="p-4 bg-black/40 rounded-2xl border border-white/5 text-[10px] font-mono text-emerald-400/80">
                                            A = P(1 + r/100)^n (CI)<br/>
                                            Alligation: Cheaper:Dearer = (D-M):(M-C)
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t border-white/5">
                                        <button className="w-full py-4 bg-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                                            <Hash size={14} /> Download_Formula_PDF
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
