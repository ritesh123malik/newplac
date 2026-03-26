'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Calendar, 
    Globe, 
    Zap, 
    Cpu, 
    Target, 
    Trophy, 
    ArrowUpRight, 
    ExternalLink, 
    Search,
    Filter,
    Clock,
    MapPin,
    Users,
    ChevronDown,
    Layers,
    Hexagon
} from 'lucide-react';

const HACKATHON_DATA = [
    {
        id: 'h-in-1',
        title: 'Smart India Hackathon 2025',
        track: 'India Special',
        date: 'Dec 8-12, 2025',
        location: 'National (Multiple Nodes)',
        logo: 'https://www.sih.gov.in/favicon.ico',
        url: 'https://sih.gov.in',
        status: 'Grand Finale',
        prize: '₹1,00,000 per problem',
        badge: 'NATIONAL LEVEL'
    },
    {
        id: 'h-in-2',
        title: 'Flipkart GRiD 7.0',
        track: 'India Special',
        date: 'July - Sept 2025',
        location: 'Virtual / Bengaluru',
        logo: 'https://www.flipkart.com/favicon.ico',
        url: 'https://unstop.com/hackathons/flipkart-grid-60-software-development-track-flipkart-1090150',
        status: 'Upcoming',
        prize: '₹6,00,000 + PPIs',
        badge: 'SDE RECRUITING'
    },
    {
        id: 'h-1',
        title: 'ETHGlobal Taipei',
        track: 'ETH/Web3',
        date: 'Apr 4-6, 2025',
        location: 'Taipei, Taiwan',
        logo: 'https://ethglobal.com/favicon.ico',
        url: 'https://ethglobal.com/events/taipei',
        status: 'Open',
        prize: '$50,000+'
    },
    {
        id: 'h-2',
        title: 'Open Agents (Async)',
        track: 'AI/Web3',
        date: 'Apr 24 - May 6, 2026',
        location: 'Virtual',
        logo: 'https://ethglobal.com/favicon.ico',
        url: 'https://ethglobal.com',
        status: 'Upcoming',
        prize: '$100,000+'
    },
    {
        id: 'h-in-3',
        title: 'India Innovates 2026',
        track: 'India Special',
        date: 'Mar 28, 2026',
        location: 'Bharat Mandapam, Delhi',
        logo: 'https://indiainnovates.org/favicon.ico',
        url: 'https://indiainnovates.org',
        status: 'Registering',
        prize: 'Civic Tech Glory',
        badge: 'GOVT INITIATIVE'
    },
    {
        id: 'h-in-4',
        title: 'Goldman Sachs India',
        track: 'India Special',
        date: 'May 17-18, 2025',
        location: 'Online',
        logo: 'https://www.goldmansachs.com/favicon.ico',
        url: 'https://www.goldmansachs.com/careers/students/programs/india-hackathon.html',
        status: 'Upcoming',
        prize: 'Internships + Full-time',
        badge: 'ELITE HIRE'
    },
    {
        id: 'h-in-5',
        title: 'Innerve X (AIT Pune)',
        track: 'India Special',
        date: 'Jan 29-31, 2026',
        location: 'Pune, Maharashtra',
        logo: 'https://devfolio.co/favicon.ico',
        url: 'https://devfolio.co',
        status: 'Announced',
        prize: '₹2,00,000+',
        badge: 'STUDENT LED'
    },
    {
        id: 'h-in-6',
        title: 'E-Raksha Hackathon',
        track: 'India Special',
        date: 'Jan 16-18, 2026',
        location: 'IIT Delhi',
        logo: 'https://unstop.com/favicon.ico',
        url: 'https://unstop.com',
        status: 'Upcoming',
        prize: 'Cyber Security Honors',
        badge: 'NATIONAL LEVEL'
    },
    {
        id: 'h-3',
        title: 'ETHGlobal Prague',
        track: 'ETH/Web3',
        date: 'May 30 - Jun 1, 2025',
        location: 'Prague, Czech Republic',
        logo: 'https://ethglobal.com/favicon.ico',
        url: 'https://ethglobal.com/events/prague',
        status: 'Upcoming',
        prize: '$50,000+'
    },
    {
        id: 'h-in-7',
        title: 'Thales GenTech India',
        track: 'India Special',
        date: 'Dec 2025',
        location: 'Virtual',
        logo: 'https://hackerearth.com/favicon.ico',
        url: 'https://hackerearth.com',
        status: 'Registration Open',
        prize: '₹2.75 Lakhs+',
        badge: 'CORPORATE'
    },
    {
        id: 'h-6',
        title: 'Google Solution Challenge',
        track: 'Student/General',
        date: 'Jan - Apr 2026',
        location: 'Global / Virtual',
        logo: 'https://www.google.com/favicon.ico',
        url: 'https://developers.google.com/community/gdsc-solution-challenge',
        status: 'Active',
        prize: '$10,000+'
    },
    {
        id: 'h-in-8',
        title: 'Amazon ML Challenge',
        track: 'India Special',
        date: 'Aug - Sept 2025',
        location: 'Online',
        logo: 'https://www.amazon.jobs/favicon.ico',
        url: 'https://unstop.com',
        status: 'Announced',
        prize: '₹6,00,000+ + SDE Roles',
        badge: 'SDE RECRUITING'
    }
];

const TRACKS = ['All', 'India Special', 'ETH/Web3', 'AI/Web3', 'General', 'Student/General'];

export default function HackathonHub() {
    const [selectedTrack, setSelectedTrack] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const filteredHackathons = HACKATHON_DATA.filter(h => {
        const matchesTrack = selectedTrack === 'All' || h.track === selectedTrack;
        const matchesSearch = h.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             h.location.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTrack && matchesSearch;
    });

    if (!isMounted) return null;

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30">
            <main className="pt-32 pb-20 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Section */}
                    <div className="relative mb-16 overflow-hidden rounded-[3rem] border border-white/5 bg-gradient-to-br from-cyan-900/20 via-black to-black p-12 md:p-24">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(6,182,212,0.15),transparent_50%)]" />
                        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                            >
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                                    <Zap size={12} className="fill-cyan-400" /> Sector_Hackathon_Hub_v1.0
                                </div>
                                <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-none mb-8">
                                    GLOBAL <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-600">ARENA.</span>
                                </h1>
                                <p className="text-gray-400 max-w-xl text-lg font-medium mb-12">
                                    The definitive calendar for high-stakes building. From ETHGlobal to major tech championships – your next moonshot starts here.
                                </p>
                                <div className="flex gap-4">
                                    <button className="px-8 py-4 bg-cyan-600 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-cyan-500 transition-all text-black flex items-center gap-2">
                                        Check Elite Events <ArrowUpRight size={16} />
                                    </button>
                                    <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2">
                                        How to Win? <Trophy size={16} className="text-cyan-500" />
                                    </button>
                                </div>
                            </motion.div>
                            
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="hidden lg:block relative"
                            >
                                <div className="absolute inset-0 bg-cyan-500/20 blur-[120px] rounded-full" />
                                <div className="relative p-8 rounded-[4rem] border border-white/10 bg-white/[0.02] backdrop-blur-3xl">
                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="p-6 rounded-3xl bg-black/40 border border-white/5 text-center">
                                            <Calendar className="mx-auto text-cyan-400 mb-4" size={32} />
                                            <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-1">Upcoming_Events</p>
                                            <p className="text-3xl font-black tabular-nums">140+</p>
                                        </div>
                                        <div className="p-6 rounded-3xl bg-black/40 border border-white/5 text-center">
                                            <Trophy className="mx-auto text-yellow-500 mb-4" size={32} />
                                            <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-1">Total_Pool</p>
                                            <p className="text-3xl font-black tabular-nums">$2.4M</p>
                                        </div>
                                        <div className="p-6 rounded-3xl bg-black/40 border border-white/5 text-center">
                                            <Globe className="mx-auto text-blue-400 mb-4" size={32} />
                                            <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-1">Host_Regions</p>
                                            <p className="text-3xl font-black tabular-nums">24</p>
                                        </div>
                                        <div className="p-6 rounded-3xl bg-black/40 border border-white/5 text-center">
                                            <Users className="mx-auto text-indigo-400 mb-4" size={32} />
                                            <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-1">Elite_Builders</p>
                                            <p className="text-3xl font-black tabular-nums">12K</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Filters and Controls */}
                    <div className="flex flex-col md:flex-row gap-8 items-center justify-between mb-12">
                        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5 overflow-x-auto max-w-full">
                            {TRACKS.map(track => (
                                <button
                                    key={track}
                                    onClick={() => setSelectedTrack(track)}
                                    className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${selectedTrack === track ? 'bg-cyan-600 text-black' : 'text-gray-500 hover:text-white'}`}
                                >
                                    {track}
                                </button>
                            ))}
                        </div>

                        <div className="relative w-full md:w-80 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-hover:text-cyan-400 transition-colors" size={18} />
                            <input 
                                type="text"
                                placeholder="Search events..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-6 py-3 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:border-cyan-500/50 transition-all text-sm font-medium"
                            />
                        </div>
                    </div>

                    {/* Hackathon Cards Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence mode="popLayout">
                            {filteredHackathons.map((h, i) => (
                                <motion.div
                                    key={h.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="group p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 transition-all relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-[60px] group-hover:bg-cyan-500/10 transition-colors" />
                                    
                                    <div className="flex items-start justify-between mb-8">
                                        <div className="flex gap-4 items-center">
                                            <div className="w-12 h-12 rounded-2xl bg-black flex items-center justify-center p-2 border border-white/10 group-hover:border-cyan-500/30 transition-all">
                                                <img src={h.logo} alt={h.title} className="w-full h-full object-contain" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-[10px] font-black uppercase text-cyan-500 tracking-[0.15em]">{h.track}</span>
                                                    {h.badge && (
                                                        <span className="text-[9px] font-black px-2 py-0.5 rounded bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
                                                            {h.badge}
                                                        </span>
                                                    )}
                                                </div>
                                                <h3 className="text-xl font-bold leading-tight group-hover:text-white transition-colors">{h.title}</h3>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4 mb-8">
                                        <div className="flex items-center gap-3 text-gray-400">
                                            <Calendar size={16} className="text-cyan-500/70" />
                                            <span className="text-[13px] font-medium">{h.date}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-gray-400">
                                            <MapPin size={16} className="text-cyan-500/70" />
                                            <span className="text-[13px] font-medium">{h.location}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-gray-400">
                                            <Trophy size={16} className="text-yellow-500/70" />
                                            <span className="text-[13px] font-bold text-gray-300">{h.prize}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between gap-4 pt-6 border-t border-white/5">
                                        <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full border ${
                                            h.status === 'Open' ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400' :
                                            h.status === 'Active' ? 'border-cyan-500/30 bg-cyan-500/5 text-cyan-400' :
                                            'border-white/10 bg-white/5 text-gray-500'
                                        }`}>
                                            {h.status}
                                        </span>
                                        <a 
                                            href={h.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-6 py-2 rounded-xl bg-white/5 hover:bg-cyan-600 hover:text-black text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2"
                                        >
                                            Participate <ExternalLink size={12} />
                                        </a>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Quick Action Vault */}
                    <section className="mt-32">
                        <div className="flex items-center gap-4 mb-12">
                            <Layers className="text-cyan-500" size={32} />
                            <h2 className="text-3xl font-black uppercase tracking-tight leading-none">The_Global_Vault</h2>
                        </div>
                        <div className="grid md:grid-cols-4 gap-6">
                            {[
                                { name: 'Unstop (India)', desc: 'India\'s biggest competition aggregator.', url: 'https://unstop.com' },
                                { name: 'Devfolio India', desc: 'The home of student hackathons in Bharat.', url: 'https://devfolio.co/india' },
                                { name: 'MLH Seasons', desc: '200+ global student-led hackathons.', url: 'https://mlh.io' },
                                { name: 'ETHGlobal', desc: 'The biggest Web3 hackathons in existence.', url: 'https://ethglobal.com' }
                            ].map((v, i) => (
                                <a 
                                    key={i}
                                    href={v.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-8 rounded-[3rem] bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 transition-all flex flex-col justify-between group"
                                >
                                    <div className="mb-8">
                                        <h4 className="text-xl font-bold mb-3">{v.name}</h4>
                                        <p className="text-xs text-gray-500 leading-relaxed font-medium">{v.desc}</p>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-cyan-500">Visit Portal</span>
                                        <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-cyan-600 group-hover:text-black transition-all">
                                            <ArrowUpRight size={18} />
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </section>

                    {/* Elite Strategy Banner */}
                    <div className="mt-32 p-12 md:p-24 rounded-[4rem] bg-cyan-600 relative overflow-hidden text-black flex items-center justify-center text-center">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.2),transparent_70%)]" />
                        <div className="relative z-10 max-w-2xl">
                            <Hexagon size={64} className="mx-auto mb-8 opacity-20" />
                            <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-8 leading-tight">THE HACKER'S SECTOR.</h2>
                            <p className="text-black/70 font-bold mb-12">
                                Building is the only arbitrage. Track these dates, form your elite squad, and dominate the world's most prestigious developer arenas.
                            </p>
                            <button className="px-12 py-5 bg-black text-white rounded-3xl font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-2xl">
                                Join the Squad
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
