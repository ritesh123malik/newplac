'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import {
    Swords,
    Gamepad,
    PlusCircle,
    DoorOpen,
    Trash2,
    Info,
    Dice6,
    ChevronRight,
    Terminal,
    Trophy,
    RefreshCw,
    Code,
    Send,
    Hourglass,
    CheckCircle,
    Users,
    Tag,
    Clock,
    Flame
} from 'lucide-react';
import { Header as Navbar } from '@/components/layout/Header';
import { toast } from 'sonner';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '@/lib/supabase/client';

export default function CodeArena() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center text-white font-black tracking-widest uppercase">Initializing_Neural_Link...</div>}>
            <CodeArenaContent />
        </Suspense>
    );
}

function CodeArenaContent() {
    const { user } = useAuth();
    const searchParams = useSearchParams();
    const router = useRouter();
    
    // Check for room code in URL on mount
    const urlRoom = searchParams.get('room');
    
    const [isMounted, setIsMounted] = useState(false);
    const generateRoomCode = () => 'DUEL-' + Math.random().toString(36).substring(2, 7).toUpperCase();
    const [roomCode, setRoomCode] = useState('');
    const [duel, setDuel] = useState<any>(null);
    const [difficulty, setDifficulty] = useState('any');
    const [isLoading, setIsLoading] = useState(false);
    const [answer, setAnswer] = useState('');
    const [logs, setLogs] = useState<string[]>([]);
    
    const pollingInterval = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        setIsMounted(true);
        if (!roomCode) {
            setRoomCode(urlRoom || generateRoomCode());
        }
    }, [urlRoom]);

    const addLog = (msg: string) => {
        setLogs(prev => [...prev.slice(-4), msg]);
    };

    const fetchDuel = async (code: string) => {
        try {
            const res = await fetch(`/api/code-arena?roomCode=${code}`);
            if (res.ok) {
                const data = await res.json();
                setDuel(data);
                
                // If match finished, stop polling
                if (data.status === 'finished') {
                    if (pollingInterval.current) clearInterval(pollingInterval.current);
                }
            }
        } catch (e) {
            console.error('Error fetching duel:', e);
        }
    };

    useEffect(() => {
        if (urlRoom && user && !duel) {
            handleJoin();
        }
    }, [urlRoom, !!user]); // Check against !!user to avoid loop if user changes

    useEffect(() => {
        if (duel?.room_code) {
            if (!pollingInterval.current) {
                pollingInterval.current = setInterval(() => fetchDuel(duel.room_code), 3000);
            }
        }
        return () => {
            if (pollingInterval.current) clearInterval(pollingInterval.current);
        };
    }, [duel?.room_code]);

    const handleCreate = async () => {
        if (!user) return toast.error('Please login first');
        setIsLoading(true);
        try {
            const res = await fetch('/api/code-arena', {
                method: 'POST',
                body: JSON.stringify({ action: 'create', roomCode })
            });
            if (res.ok) {
                const data = await res.json();
                setDuel(data);
                toast.success('Room Created!', { description: `Room Code: ${roomCode}` });
                addLog(`✅ Room "${roomCode}" created. Share code to opponent!`);
            } else {
                const data = await res.json();
                toast.error(data.error || 'Failed to create room');
                addLog(`❌ Creation failed: ${data.error || 'Unknown error'}`);
            }
        } catch (e) {
            toast.error('Connection error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleJoin = async () => {
        if (!user) return toast.error('Please login first');
        setIsLoading(true);
        try {
            const res = await fetch('/api/code-arena', {
                method: 'POST',
                body: JSON.stringify({ action: 'join', roomCode })
            });
            const data = await res.json();
            if (res.ok) {
                setDuel(data);
                toast.success('Joined Arena!');
                addLog(`🔗 Joined room ${roomCode}. Ready to fight.`);
            } else {
                toast.error(data.error || 'Failed to join room');
                addLog(`❌ Join failed: ${data.error || 'Unknown error'}`);
            }
        } catch (e) {
            toast.error('Connection error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleStart = async () => {
        if (!duel) return;
        try {
            const res = await fetch('/api/code-arena', {
                method: 'POST',
                body: JSON.stringify({ 
                    action: 'start', 
                    duelId: duel.id,
                    filters: difficulty !== 'any' ? { difficulty } : {}
                })
            });
            if (res.ok) {
                const data = await res.json();
                setDuel(data);
                toast.success('Duel Started!');
                addLog(`⚔️ DUEL STARTED! Get ready.`);
            }
        } catch (e) {
            toast.error('Failed to start duel');
        }
    };

    const handleSubmit = async () => {
        if (!duel || !duel.current_problem) return;
        if (!answer.trim()) return toast.error('Answer cannot be empty');
        
        try {
            const res = await fetch('/api/code-arena', {
                method: 'POST',
                body: JSON.stringify({ 
                    action: 'submit', 
                    duelId: duel.id, 
                    answer, 
                    problemSlug: duel.current_problem.slug 
                })
            });
            if (res.ok) {
                const data = await res.json();
                setDuel(data);
                toast.success('Solution Submitted!');
                addLog(`📝 Solution sent. Waiting for judge...`);
                setAnswer('');

                // Check if both submitted (simulated trigger for resolve)
                if (data.p1_last_correct !== null && data.p2_last_correct !== null) {
                    // Resolve round
                    setTimeout(() => handleResolve(), 1000);
                }
            }
        } catch (e) {
            toast.error('Submission failed');
        }
    };

    const handleResolve = async () => {
        try {
            const res = await fetch('/api/code-arena', {
                method: 'POST',
                body: JSON.stringify({ action: 'resolve', duelId: duel.id })
            });
            if (res.ok) {
                const data = await res.json();
                setDuel(data);
                addLog(`🏅 Round resolved! Check scores.`);
            }
        } catch (e) {
             console.error('Resolve error:', e);
        }
    };

    const copyInviteLink = () => {
        const link = `${window.location.origin}/code-arena?room=${duel?.room_code || roomCode}`;
        navigator.clipboard.writeText(link);
        toast.success('Invite link copied!', { description: link });
        addLog(`📋 Invite link copied to clipboard.`);
    };

    const isP1 = user?.id === duel?.player1_id;
    const isP2 = user?.id === duel?.player2_id;
    const hasSubmitted = isP1 ? duel?.p1_last_correct : duel?.p2_last_correct;

    if (!isMounted) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center text-white font-black tracking-widest uppercase">
                Initializing_Neural_Link...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-purple-500/30">
            <Navbar />

            <main className="pt-24 pb-20 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
                        <div>
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6"
                            >
                                <Swords size={12} /> Competitive_Neural_Arena
                            </motion.div>
                            <h1 className="text-5xl sm:text-7xl font-black uppercase tracking-tighter leading-none mb-4">
                                Code<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">Arena.</span>
                            </h1>
                            <p className="text-gray-500 max-w-xl text-lg font-medium leading-relaxed">
                                1v1 High-Stakes Coding Duels. Prove your speed, logic, and tactical edge. 
                                First to 3 points takes the crown.
                            </p>
                        </div>

                        <div className="flex items-center gap-4 bg-white/[0.02] border border-white/5 p-4 rounded-3xl">
                            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                            <div className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                                Active_Duel_Zone_ONLINE
                            </div>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-[1fr,1.4fr] gap-8">
                        {/* LEFT: Lobby & Rules */}
                        <div className="space-y-8">
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="p-10 rounded-[3rem] bg-white/[0.02] border border-white/5 relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity">
                                    <Gamepad size={40} className="text-purple-500 rotate-12" />
                                </div>
                                <h3 className="text-2xl font-black uppercase tracking-tighter mb-8 flex items-center gap-3">
                                    <DoorOpen className="text-purple-500" /> Duel_Lobby
                                </h3>

                                <div className="space-y-4 mb-10">
                                    <div className="relative">
                                        <input 
                                            type="text" 
                                            value={roomCode}
                                            onChange={(e) => setRoomCode(e.target.value)}
                                            placeholder="Room Secret Code"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-sm font-bold text-white focus:outline-none focus:border-purple-500/50 transition-all uppercase tracking-widest"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <button 
                                            onClick={handleCreate}
                                            disabled={isLoading}
                                            className="py-5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-black uppercase tracking-[0.2em] text-[10px] transition-all flex items-center justify-center gap-3 shadow-xl shadow-purple-600/20"
                                        >
                                            <PlusCircle size={14} /> Create
                                        </button>
                                        <button 
                                            onClick={handleJoin}
                                            disabled={isLoading}
                                            className="py-5 rounded-2xl border border-white/10 hover:bg-white/5 text-gray-400 hover:text-white font-black uppercase tracking-[0.2em] text-[10px] transition-all flex items-center justify-center gap-3"
                                        >
                                            <DoorOpen size={14} /> Join
                                        </button>
                                    </div>
                                </div>

                                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between w-full">
                                    <div className="flex items-center gap-3">
                                        <Info size={14} className="text-purple-400" />
                                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                                            {duel ? `Session: ${duel.room_code}` : 'No active session'}
                                        </span>
                                    </div>
                                    <button 
                                        onClick={copyInviteLink}
                                        className="text-[9px] font-black text-purple-400 uppercase hover:text-white transition-colors"
                                    >
                                        Copy Invite Link
                                    </button>
                                </div>
                            </motion.div>

                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="p-10 rounded-[3rem] bg-white/[0.02] border border-white/5"
                            >
                                <h3 className="text-xl font-black uppercase tracking-tighter mb-6 flex items-center gap-3">
                                    <Dice6 className="text-indigo-500" /> Duel_Directives
                                </h3>
                                <ul className="space-y-4">
                                    {[
                                        'Both duelists must occupy the same neural room.',
                                        'Deploy "Start Random Duel" to initialize the engagement.',
                                        'Solving is pattern-based: Logic accuracy > Code volume.',
                                        'Victory requires 3 accumulated points.',
                                        'Automated judge resolves each round instantly.'
                                    ].map((rule, i) => (
                                        <li key={i} className="flex gap-4 text-xs font-medium text-gray-400 leading-relaxed">
                                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                                            {rule}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        </div>

                        {/* RIGHT: Duel Arena */}
                        <div className="space-y-8">
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="p-1 rounded-[3.5rem] bg-gradient-to-b from-white/10 to-transparent"
                            >
                                <div className="bg-[#0a0a0a] rounded-[3.2rem] p-10 min-h-[500px] flex flex-col">
                                    {/* Arena Header: Scoreboard */}
                                    <div className="flex items-center justify-between mb-12 bg-white/[0.02] border border-white/5 rounded-3xl p-8">
                                        <div className="text-center group">
                                            <div className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-2 group-hover:text-purple-400 transition-colors">Player_01</div>
                                            <div className="text-5xl font-black text-white tracking-tighter tabular-nums">{duel?.p1_score || 0}</div>
                                            <div className="text-[8px] font-bold text-purple-500 uppercase tracking-widest mt-1">
                                                {isP1 ? 'YOU' : duel?.player1_id ? 'Opponent' : 'Waiting...'}
                                            </div>
                                        </div>
                                        
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="text-2xl font-black text-gray-800 tracking-[0.3em]">VS</div>
                                            {(!duel?.player2_id || !duel?.player1_id) && (
                                                <div className="text-[8px] font-black text-amber-500 animate-pulse uppercase tracking-[0.2em]">Synchronization_Pending</div>
                                            )}
                                        </div>

                                        <div className="text-center group">
                                            <div className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-2 group-hover:text-indigo-400 transition-colors">Player_02</div>
                                            <div className="text-5xl font-black text-white tracking-tighter tabular-nums">{duel?.p2_score || 0}</div>
                                            <div className="text-[8px] font-bold text-indigo-400 uppercase tracking-widest mt-1">
                                                {isP2 ? 'YOU' : duel?.player2_id ? 'Opponent' : 'Waiting...'}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Arena Content */}
                                    <div className="flex-grow flex flex-col items-center justify-center py-10">
                                        {!duel?.current_problem ? (
                                            <div className="text-center space-y-8">
                                                <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mx-auto border border-white/10 group transition-all hover:border-purple-500/50">
                                                    <Flame size={40} className="text-gray-700 group-hover:text-purple-500 transition-colors" />
                                                </div>
                                                <div className="space-y-2">
                                                    <h4 className="text-2xl font-black uppercase tracking-tighter text-gray-500 italic">Ready_for_Combat?</h4>
                                                    <p className="text-[10px] font-bold text-gray-700 uppercase tracking-widest">
                                                        {(!duel?.player1_id || !duel?.player2_id) 
                                                            ? 'Awaiting second neural link...' 
                                                            : 'Connection established. Begin engagement.'}
                                                    </p>
                                                </div>
                                                {duel?.player1_id && duel?.player2_id && isP1 && (
                                                    <div className="space-y-6">
                                                        <div className="flex gap-2 justify-center">
                                                            {['any', 'Easy', 'Medium', 'Hard'].map((diff) => (
                                                                <button
                                                                    key={diff}
                                                                    onClick={() => setDifficulty(diff)}
                                                                    className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${difficulty === diff ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-600/20' : 'bg-white/5 border-white/10 text-gray-500 hover:text-white'}`}
                                                                >
                                                                    {diff}
                                                                </button>
                                                            ))}
                                                        </div>
                                                        <button 
                                                            onClick={handleStart}
                                                            className="px-10 py-6 rounded-3xl bg-white text-black font-black uppercase tracking-[0.3em] text-[10px] hover:bg-purple-500 hover:text-white transition-all shadow-2xl shadow-white/10"
                                                        >
                                                            Deploy_Challenge
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <div className="w-full space-y-10">
                                                <motion.div 
                                                    initial={{ opacity: 0, x: 20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    className="p-8 rounded-3xl bg-white/[0.03] border border-white/10"
                                                >
                                                    <div className="flex items-center justify-between mb-4">
                                                        <div className="text-sm font-black uppercase tracking-tighter flex items-center gap-3">
                                                            <Terminal size={16} className="text-purple-400" />
                                                            {duel.current_problem.title}
                                                        </div>
                                                        <div className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest border border-white/10 ${
                                                            duel.current_problem.difficulty === 'Easy' ? 'text-emerald-400 bg-emerald-500/10' :
                                                            duel.current_problem.difficulty === 'Medium' ? 'text-amber-400 bg-amber-500/10' : 'text-rose-400 bg-rose-500/10'
                                                        }`}>
                                                            {duel.current_problem.difficulty}
                                                        </div>
                                                    </div>
                                                    <p className="text-sm text-gray-400 font-medium leading-relaxed">
                                                        {duel.current_problem.description || 'Analyze the problem constraints and deliver an optimal algorithmic pattern for the given scenario.'}
                                                    </p>
                                                    <div className="mt-6 flex items-center gap-4">
                                                        <div className="flex items-center gap-2 text-[10px] font-black text-gray-600 uppercase tracking-widest">
                                                            <Tag size={12} /> {duel.current_problem.platform}
                                                        </div>
                                                        <div className="flex items-center gap-2 text-[10px] font-black text-gray-600 uppercase tracking-widest">
                                                            <Clock size={12} /> Real-time_Judging
                                                        </div>
                                                    </div>
                                                </motion.div>

                                                <div className="space-y-4">
                                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block px-2">Solution_Buffer_Input</label>
                                                    <textarea 
                                                        value={answer}
                                                        onChange={(e) => setAnswer(e.target.value)}
                                                        disabled={hasSubmitted}
                                                        rows={6}
                                                        placeholder="Inject pattern logic here... (e.g. hashmap, two pointers, dfs)"
                                                        className="w-full bg-white/5 border border-white/10 rounded-3xl p-8 text-sm font-bold text-white focus:outline-none focus:border-purple-500/50 transition-all font-mono placeholder:text-gray-800 disabled:opacity-50"
                                                    />
                                                    <div className="flex items-center justify-between">
                                                        <button 
                                                            onClick={handleSubmit}
                                                            disabled={hasSubmitted || !answer.trim()}
                                                            className="px-10 py-6 rounded-3xl bg-purple-600 hover:bg-purple-500 text-white font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl shadow-purple-600/20 transition-all flex items-center gap-4 group disabled:opacity-50"
                                                        >
                                                            {hasSubmitted ? 'Solution_Locked' : 'Commit_Logic'}
                                                            {!hasSubmitted && <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                                                        </button>
                                                        {hasSubmitted && (
                                                            <div className="flex items-center gap-3 text-[10px] font-black text-amber-500 uppercase tracking-widest animate-pulse">
                                                                <Hourglass size={14} /> Awaiting_Synchronization
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Winner Modal (Overlay) */}
                                    <AnimatePresence>
                                        {duel?.status === 'finished' && (
                                            <motion.div 
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="absolute inset-0 z-10 bg-black/90 backdrop-blur-xl rounded-[3.2rem] flex flex-col items-center justify-center p-12 text-center"
                                            >
                                                <div className="w-32 h-32 rounded-full bg-yellow-500/10 flex items-center justify-center mb-10 border border-yellow-500/20">
                                                    <Trophy size={60} className="text-yellow-500" />
                                                </div>
                                                <h2 className="text-6xl font-black uppercase tracking-tighter mb-4 italic">
                                                    Dominion<span className="text-yellow-500">_Secured.</span>
                                                </h2>
                                                <p className="text-sm font-black uppercase tracking-[0.3em] text-gray-500 mb-12">
                                                    The Duel has concluded. {duel.winner_id === user?.id ? 'You are VICTORIOUS.' : 'You have been OUTPERFORMED.'}
                                                </p>
                                                <div className="flex gap-6">
                                                    <button 
                                                        onClick={() => window.location.reload()}
                                                        className="px-10 py-6 rounded-full bg-white text-black font-black uppercase tracking-[0.2em] text-[10px] hover:bg-yellow-500 hover:text-white transition-all"
                                                    >
                                                        Initiate_New_Battle
                                                    </button>
                                                    <button 
                                                        onClick={() => window.location.href = '/dashboard'}
                                                        className="px-10 py-6 rounded-full border border-white/10 text-gray-500 font-black uppercase tracking-[0.2em] text-[10px] hover:text-white transition-all"
                                                    >
                                                        Exit_Arena
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* Arena Footer: Log */}
                                    <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
                                        <div className="flex flex-col gap-1 max-w-[70%]">
                                            {logs.map((log, i) => (
                                                <div key={i} className={`text-[9px] font-black uppercase tracking-widest font-mono flex items-center gap-2 ${i === logs.length - 1 ? 'text-purple-400' : 'text-gray-700'}`}>
                                                    <ChevronRight size={10} /> {log}
                                                </div>
                                            ))}
                                            {logs.length === 0 && (
                                                <div className="text-[9px] font-black uppercase tracking-widest text-gray-800 font-mono italic">
                                                    Initializing_Log_Buffer...
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex gap-4">
                                            <button 
                                                onClick={() => {
                                                    setDuel(null);
                                                    setRoomCode('DUEL' + Math.floor(1000 + Math.random() * 9000));
                                                    addLog("🔄 System reset. Ready for new engagement.");
                                                }}
                                                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-600 hover:text-white transition-all hover:bg-rose-500/10 hover:border-rose-500/50"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer Background Decoration */}
            <div className="fixed bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-20" />
        </div>
    );
}
