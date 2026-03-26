'use client';

import React, { useState, useEffect } from 'react';
import { 
    Github, 
    Terminal, 
    Settings, 
    Folder, 
    History, 
    Download, 
    ExternalLink, 
    CheckCircle2, 
    AlertCircle,
    Copy,
    ChevronRight,
    Search,
    User,
    Code2,
    ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Data for Log
const MOCK_LOG = [
    {
        id: 'lc-1',
        problemName: 'Two Sum',
        platform: 'leetcode',
        language: 'python',
        timestamp: '2026-03-26T14:30:00Z',
        success: true,
        filePath: 'LeetCode/Two_Sum.py'
    },
    {
        id: 'cf-1',
        problemName: 'A. Theatre Square',
        platform: 'codeforces',
        language: 'cpp',
        timestamp: '2026-03-26T12:15:00Z',
        success: true,
        filePath: 'Codeforces/A_Theatre_Square.cpp'
    },
    {
        id: 'lc-2',
        problemName: 'Valid Parentheses',
        platform: 'leetcode',
        language: 'java',
        timestamp: '2026-03-25T18:45:00Z',
        success: false,
        error: 'GitHub Token Expired'
    }
];

export default function CodeVaultPage() {
    const [activeTab, setActiveTab] = useState('setup');
    const [mounted, setMounted] = useState(false);
    const [status, setStatus] = useState('idle'); // idle, checking, connected, error

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return <div className="min-h-screen bg-[#080c12]" />;

    return (
        <div className="min-h-screen bg-[#080c12] text-[#e6edf3] font-mono selection:bg-[#39d353]/30">
            {/* Ambient Background Glow */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#39d353]/5 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-primary/5 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-6xl mx-auto px-4 pt-32 pb-20 relative z-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-[#30363d] pb-8">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-[#161b22] border border-[#30363d] flex items-center justify-center shadow-lg shadow-[#39d353]/10">
                                <Terminal className="text-[#39d353]" size={28} />
                            </div>
                            <div>
                                <h1 className="text-3xl font-black tracking-tight text-white font-sans italic uppercase">Code Vault</h1>
                                <p className="text-[#8b949e] text-sm tracking-widest uppercase font-bold">Auto GitHub Sync Hub</p>
                            </div>
                        </div>
                        <p className="text-[#8b949e] max-w-xl leading-relaxed">
                            Automatically saves your accepted LeetCode & Codeforces solutions to a GitHub repository the moment you hit "Submit".
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold transition-all ${
                            status === 'connected' ? 'bg-[#39d353]/10 border-[#39d353]/20 text-[#39d353]' : 'bg-[#161b22] border-[#30363d] text-[#8b949e]'
                        }`}>
                            <div className={`w-2 h-2 rounded-full ${status === 'connected' ? 'bg-[#39d353] shadow-[0_0_8px_#39d353]' : 'bg-[#484f58]'}`} />
                            {status === 'connected' ? 'ACTIVE SYNC' : 'STANDBY'}
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 bg-[#161b22] border border-[#30363d] rounded-xl text-sm font-bold hover:border-[#39d353] hover:text-[#39d353] transition-all">
                            <Download size={16} /> Extension
                        </button>
                    </div>
                </div>

                {/* Main Dashboard Grid */}
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    {/* Left Sidebar - Tabs */}
                    <div className="lg:col-span-3 space-y-2">
                        {[
                            { id: 'setup', icon: Settings, label: 'Configuration' },
                            { id: 'folders', icon: Folder, label: 'Folder Map' },
                            { id: 'activity', icon: History, label: 'Activity Log' },
                            { id: 'guide', icon: ShieldCheck, label: 'Install Guide' }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all group ${
                                    activeTab === tab.id 
                                    ? 'bg-[#39d353]/10 text-[#39d353] border border-[#39d353]/20 shadow-lg shadow-[#39d353]/5' 
                                    : 'text-[#8b949e] hover:bg-[#161b22] hover:text-white'
                                }`}
                            >
                                <tab.icon size={18} className={activeTab === tab.id ? 'text-[#39d353]' : 'text-[#484f58] group-hover:text-[#8b949e]'} />
                                {tab.label.toUpperCase()}
                            </button>
                        ))}

                        <div className="mt-8 p-4 rounded-2xl bg-gradient-to-br from-[#161b22] to-[#0d1117] border border-[#30363d] relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-[#39d353]/5 blur-[40px] rounded-full" />
                            <h4 className="text-[10px] font-black text-[#8b949e] tracking-[0.2em] mb-3 uppercase">Companion Tools</h4>
                            <p className="text-[11px] text-[#484f58] mb-4">Code Vault works best with the optional Chrome Extension for real-time interception.</p>
                            <a href="#" className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-[#30363d] hover:bg-[#39d353] hover:text-[#0e1117] text-white text-[11px] font-black uppercase transition-all">
                                Get Chrome Extension
                            </a>
                        </div>
                    </div>

                    {/* Right Content Area */}
                    <div className="lg:col-span-9 bg-[#0d1117] border border-[#30363d] rounded-2xl overflow-hidden shadow-2xl relative">
                        {/* Terminal Window Decoration */}
                        <div className="flex items-center justify-between px-4 py-2.5 bg-[#161b22] border-b border-[#30363d]">
                            <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full bg-[#f85149]" />
                                <div className="w-2.5 h-2.5 rounded-full bg-[#d29922]" />
                                <div className="w-2.5 h-2.5 rounded-full bg-[#39d353]" />
                                <span className="ml-3 text-[10px] font-bold text-[#8b949e] uppercase tracking-widest">
                                    vault_shell — {activeTab}
                                </span>
                            </div>
                            <div className="flex items-center gap-4 text-[10px] font-bold text-[#484f58]">
                                <span>UTF-8</span>
                                <span>LNMIIT/MASTER</span>
                            </div>
                        </div>

                        <div className="p-8 min-h-[500px]">
                            <AnimatePresence mode="wait">
                                {activeTab === 'setup' && (
                                    <motion.div
                                        key="setup"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="space-y-8"
                                    >
                                        <div className="grid md:grid-cols-2 gap-8">
                                            <div className="space-y-6">
                                                <div>
                                                    <label className="flex items-center gap-2 text-[10px] font-black text-[#8b949e] tracking-[0.2em] mb-2 uppercase">
                                                        <ShieldCheck size={12} className="text-[#39d353]" />
                                                        GitHub PAT <span className="text-[#484f58] lowercase">(needs repo scope)</span>
                                                    </label>
                                                    <div className="group relative">
                                                        <input 
                                                            type="password" 
                                                            placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                                                            className="w-full bg-[#161b22] border border-[#30363d] rounded-xl px-4 py-3 outline-none focus:border-[#39d353] focus:ring-4 focus:ring-[#39d353]/10 transition-all font-mono text-sm placeholder:text-[#484f58]"
                                                        />
                                                    </div>
                                                </div>

                                                <div>
                                                    <label className="flex items-center gap-2 text-[10px] font-black text-[#8b949e] tracking-[0.2em] mb-2 uppercase">
                                                        <User size={12} className="text-[#58a6ff]" />
                                                        Repo Owner
                                                    </label>
                                                    <input 
                                                        type="text" 
                                                        placeholder="ritesh-malik"
                                                        className="w-full bg-[#161b22] border border-[#30363d] rounded-xl px-4 py-3 outline-none focus:border-[#39d353] transition-all font-mono text-sm placeholder:text-[#484f58]"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-6">
                                                <div>
                                                    <label className="flex items-center gap-2 text-[10px] font-black text-[#8b949e] tracking-[0.2em] mb-2 uppercase">
                                                        <Github size={12} className="text-white" />
                                                        Repo Name
                                                    </label>
                                                    <input 
                                                        type="text" 
                                                        placeholder="competitive-programming"
                                                        className="w-full bg-[#161b22] border border-[#30363d] rounded-xl px-4 py-3 outline-none focus:border-[#39d353] transition-all font-mono text-sm placeholder:text-[#484f58]"
                                                    />
                                                </div>

                                                <div>
                                                    <label className="flex items-center gap-2 text-[10px] font-black text-[#8b949e] tracking-[0.2em] mb-2 uppercase">
                                                        <Code2 size={12} className="text-[#a78bfa]" />
                                                        Branch
                                                    </label>
                                                    <input 
                                                        type="text" 
                                                        placeholder="main"
                                                        className="w-full bg-[#161b22] border border-[#30363d] rounded-xl px-4 py-3 outline-none focus:border-[#39d353] transition-all font-mono text-sm placeholder:text-[#484f58]"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                            <button 
                                                onClick={() => {
                                                    setStatus('checking');
                                                    setTimeout(() => setStatus('connected'), 1500);
                                                }}
                                                className="flex-1 py-4 rounded-xl bg-[#39d353] text-[#0e1117] font-black uppercase text-sm hover:scale-[1.02] shadow-lg shadow-[#39d353]/20 active:scale-95 transition-all"
                                            >
                                                Save & Test Connection
                                            </button>
                                            <button className="px-8 py-4 rounded-xl bg-transparent border border-[#30363d] text-[#8b949e] font-black uppercase text-sm hover:border-[#8b949e] hover:text-white transition-all">
                                                Reset
                                            </button>
                                        </div>

                                        {status === 'connected' && (
                                            <motion.div 
                                                initial={{ opacity: 0, scale: 0.95 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                className="p-4 rounded-xl bg-[#39d353]/5 border border-[#39d353]/30 flex items-center gap-3"
                                            >
                                                <CheckCircle2 size={18} className="text-[#39d353]" />
                                                <p className="text-[#39d353] text-xs font-bold uppercase tracking-wider">
                                                    Successfully linked to [ritesh-malik/competitive-programming:main]
                                                </p>
                                            </motion.div>
                                        )}
                                    </motion.div>
                                )}

                                {activeTab === 'folders' && (
                                    <motion.div
                                        key="folders"
                                        initial={{ opacity: 0, x: 10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        className="space-y-8"
                                    >
                                        <div className="p-6 rounded-2xl bg-[#161b22] border border-[#30363d]">
                                            <div className="flex items-center gap-3 mb-6">
                                                <Folder className="text-[#d29922]" size={20} />
                                                <h3 className="font-bold text-white uppercase tracking-wider">Directory Mapping</h3>
                                            </div>
                                            
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div className="space-y-4">
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <div className="w-5 h-5 rounded flex items-center justify-center bg-[#ffa116]/10 text-[#ffa116] text-[10px] font-bold border border-[#ffa116]/20">LC</div>
                                                            <span className="text-[10px] font-black text-[#8b949e] uppercase tracking-widest">LeetCode Path</span>
                                                        </div>
                                                        <input 
                                                            defaultValue="LeetCode"
                                                            className="w-full bg-[#0d1117] border border-[#30363d] rounded-xl px-4 py-2.5 outline-none focus:border-[#39d353] transition-all font-mono text-sm"
                                                        />
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <div className="w-5 h-5 rounded flex items-center justify-center bg-[#58a6ff]/10 text-[#58a6ff] text-[10px] font-bold border border-[#58a6ff]/20">CF</div>
                                                            <span className="text-[10px] font-black text-[#8b949e] uppercase tracking-widest">Codeforces Path</span>
                                                        </div>
                                                        <input 
                                                            defaultValue="Codeforces"
                                                            className="w-full bg-[#0d1117] border border-[#30363d] rounded-xl px-4 py-2.5 outline-none focus:border-[#39d353] transition-all font-mono text-sm"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="bg-[#080c12] rounded-xl border border-[#30363d] p-4 font-mono text-[11px] leading-relaxed">
                                                    <div className="text-[#58a6ff] mb-2">📦 ritesh-malik/cp-repo</div>
                                                    <div className="flex gap-2 text-[#d29922]">
                                                        <span>📁</span> <span>LeetCode/</span>
                                                    </div>
                                                    <div className="pl-6 text-[#8b949e]">└─ 📄 Two_Sum.py</div>
                                                    <div className="flex gap-2 text-[#d29922] mt-1">
                                                        <span>📁</span> <span>Codeforces/</span>
                                                    </div>
                                                    <div className="pl-6 text-[#8b949e]">└─ 📄 A_Theatre_Square.cpp</div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'activity' && (
                                    <motion.div
                                        key="activity"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="space-y-4"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="text-[10px] font-black text-[#8b949e] uppercase tracking-[0.2em]">Latest Operations</h3>
                                            <button className="text-[10px] hover:text-[#f85149] transition-colors uppercase font-bold">Clear Buffer</button>
                                        </div>
                                        
                                        <div className="space-y-3">
                                            {MOCK_LOG.map((log) => (
                                                <div key={log.id} className={`p-4 rounded-xl border transition-all ${
                                                    log.success ? 'bg-[#39d353]/5 border-[#39d353]/10' : 'bg-[#f85149]/5 border-[#f85149]/10'
                                                }`}>
                                                    <div className="flex items-start justify-between">
                                                        <div className="space-y-1">
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-white font-bold text-sm tracking-tight">{log.problemName}</span>
                                                                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded border uppercase ${
                                                                    log.platform === 'leetcode' ? 'bg-[#ffa116]/10 text-[#ffa116] border-[#ffa116]/20' : 'bg-[#58a6ff]/10 text-[#58a6ff] border-[#58a6ff]/20'
                                                                }`}>
                                                                    {log.platform === 'leetcode' ? 'LC' : 'CF'}
                                                                </span>
                                                            </div>
                                                            <p className="text-[10px] text-[#8b949e]">
                                                                {log.success ? `→ saved to ${log.filePath}` : `✗ error: ${log.error}`}
                                                            </p>
                                                        </div>
                                                        <span className="text-[9px] text-[#484f58] font-bold">
                                                            {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'guide' && (
                                    <motion.div
                                        key="guide"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="space-y-8"
                                    >
                                        <div className="space-y-10 max-w-2xl">
                                            <section className="space-y-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-lg bg-[#39d353]/20 flex items-center justify-center text-[#39d353] font-bold">1</div>
                                                    <h3 className="font-bold text-lg text-white font-sans">Install Companion Extension</h3>
                                                </div>
                                                <div className="pl-11 space-y-3">
                                                    <p className="text-sm text-[#8b949e]">Real-time detection requires the Code Vault browser extension.</p>
                                                    <div className="bg-[#161b22] border border-[#30363d] rounded-xl overflow-hidden">
                                                        <div className="px-4 py-3 border-b border-[#30363d] flex items-center gap-2">
                                                            <div className="w-3 h-3 rounded-full bg-[#f85149]" />
                                                            <div className="w-3 h-3 rounded-full bg-[#d29922]" />
                                                            <div className="w-3 h-3 rounded-full bg-[#39d353]" />
                                                        </div>
                                                        <div className="p-4 text-xs space-y-2 opacity-80">
                                                            <p>$ git clone https://github.com/placement-intel/code-vault</p>
                                                            <p className="text-[#8b949e]"># 1. Open chrome://extensions</p>
                                                            <p className="text-[#8b949e]"># 2. Enable Developer Mode</p>
                                                            <p className="text-[#8b949e]"># 3. Load Unpacked "code-vault-extension"</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </section>

                                            <section className="space-y-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-lg bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold">2</div>
                                                    <h3 className="font-bold text-lg text-white font-sans">Configure GitHub Sync</h3>
                                                </div>
                                                <div className="pl-11 space-y-3">
                                                    <p className="text-sm text-[#8b949e]">Enter your credentials in the Configuration tab and hit Save. The extension will automatically inherit these settings.</p>
                                                </div>
                                            </section>

                                            <section className="space-y-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-lg bg-[#a78bfa]/20 flex items-center justify-center text-[#a78bfa] font-bold">3</div>
                                                    <h3 className="font-bold text-lg text-white font-sans">Solve & Profit</h3>
                                                </div>
                                                <div className="pl-11 space-y-3">
                                                    <p className="text-sm text-[#8b949e]">Go to LeetCode or Codeforces. Every "Accepted" solution will be pushed to your repository instantly with zero extra effort.</p>
                                                </div>
                                            </section>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
