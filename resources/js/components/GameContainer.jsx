import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, ShieldAlert, Cpu, Share2, Award, ChevronRight } from 'lucide-react';
import Terminal from './Terminal';
import ProjectVault from './ProjectVault';
import SkillTree from './SkillTree';
import ExperienceTimeline from './ExperienceTimeline';
import ContactHub from './ContactHub';
import MatrixBackground from './MatrixBackground';

const GameContainer = () => {
    const [gameState, setGameState] = useState({
        currentZone: 0,
        unlockedZones: [0],
        progress: {},
        isGameSkipped: false
    });

    const zones = [
        { id: 'identity', title: 'Identity Room', icon: <TerminalIcon size={20} /> },
        { id: 'skills', title: 'Skills Lab', icon: <Cpu size={20} /> },
        { id: 'projects', title: 'Project Vault', icon: <ShieldAlert size={20} /> },
        { id: 'timeline', title: 'Experience Timeline', icon: <Share2 size={20} /> },
        { id: 'contact', title: 'Contact Hub', icon: <Award size={20} /> }
    ];

    const toggleSkipGame = () => {
        setGameState(prev => ({ ...prev, isGameSkipped: !prev.isGameSkipped }));
    };

    const handleTerminalCommand = (cmd, args) => {
        const commandMap = {
            'skills': 1,
            'projects': 2,
            'timeline': 3,
            'contact': 4
        };

        if (commandMap[cmd] !== undefined) {
            const nextZoneIdx = commandMap[cmd];
            setGameState(prev => ({
                ...prev,
                currentZone: nextZoneIdx,
                unlockedZones: [...new Set([...prev.unlockedZones, nextZoneIdx])]
            }));
        }
    };

    const nextZone = () => {
        const nextIdx = gameState.currentZone + 1;
        if (nextIdx < zones.length) {
            setGameState(prev => ({
                ...prev,
                currentZone: nextIdx,
                unlockedZones: [...new Set([...prev.unlockedZones, nextIdx])]
            }));
        }
    };

    return (
        <div className="min-h-screen text-slate-100 font-sans selection:bg-indigo-500/30">
            {/* Global Background Layer */}
            <div className="fixed inset-0 bg-slate-900 z-[-30]" />

            {/* Header / Navigation Overlay */}
            <header className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center bg-gradient-to-b from-slate-900 to-transparent">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <TerminalIcon size={18} className="text-white" />
                    </div>
                    <span className="font-bold tracking-tight text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        HIDDEN_RESUME
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleSkipGame}
                        className="px-4 py-2 rounded-full border border-slate-700 hover:border-slate-500 transition-all text-sm font-medium bg-slate-800/50 backdrop-blur-md"
                    >
                        {gameState.isGameSkipped ? 'Enter Game' : 'Skip Game'}
                    </button>
                    <nav className="hidden md:flex items-center gap-1 p-1 bg-slate-800/50 backdrop-blur-md rounded-full border border-slate-700">
                        {zones.map((zone, idx) => (
                            <button
                                key={zone.id}
                                disabled={!gameState.unlockedZones.includes(idx) && !gameState.isGameSkipped}
                                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-2
                                    ${gameState.currentZone === idx
                                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                                        : 'hover:bg-slate-700 text-slate-400 disabled:opacity-30 disabled:hover:bg-transparent'
                                    }`}
                                onClick={() => setGameState(prev => ({ ...prev, currentZone: idx }))}
                            >
                                {zone.icon}
                                <span className="hidden lg:inline">{zone.title}</span>
                            </button>
                        ))}
                    </nav>
                </div>
            </header>

            {/* Main Game Surface */}
            <main className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
                {gameState.isGameSkipped ? (
                    <div className="flex flex-col gap-24 py-12">
                        <div className="text-center">
                            <h2 className="text-5xl font-extrabold mb-4 tracking-tight">Full Dossier</h2>
                            <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                                Deciphered and indexed. Here is the complete technical profile, including project metrics, skill mastery, and career progression.
                            </p>
                        </div>

                        <div className="space-y-32">
                            <section id="skills-summary" className="scroll-mt-32">
                                <SkillTree />
                            </section>
                            <section id="projects-summary" className="scroll-mt-32">
                                <ProjectVault />
                            </section>
                            <section id="timeline-summary" className="scroll-mt-32">
                                <ExperienceTimeline />
                            </section>
                            <section id="contact-summary" className="scroll-mt-32">
                                <ContactHub />
                            </section>
                        </div>
                    </div>
                ) : (
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={gameState.currentZone}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full"
                        >
                            {gameState.currentZone === 0 && (
                                <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
                                    <div className="w-full max-w-3xl aspect-video bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col">
                                        <div className="h-8 bg-slate-900 border-b border-slate-800 flex items-center px-4 gap-1.5">
                                            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                                            <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
                                            <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
                                        </div>
                                        <div className="flex-1 overflow-hidden">
                                            <Terminal onCommand={handleTerminalCommand} />
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setGameState(prev => ({ ...prev, currentZone: 1, unlockedZones: [...new Set([...prev.unlockedZones, 1])] }))}
                                        className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors font-semibold uppercase tracking-wider text-sm"
                                    >
                                        Unlock Zone 2 <ChevronRight size={16} />
                                    </button>
                                </div>
                            )}
                            {gameState.currentZone === 1 && (
                                <div className="flex flex-col items-center gap-12">
                                    <SkillTree />
                                    <button
                                        onClick={nextZone}
                                        className="flex items-center gap-2 px-8 py-3 bg-indigo-600 rounded-full font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20"
                                    >
                                        Proceed to Project Vault <ChevronRight size={18} />
                                    </button>
                                </div>
                            )}
                            {gameState.currentZone === 2 && (
                                <div className="flex flex-col items-center gap-12">
                                    <ProjectVault />
                                    <button
                                        onClick={nextZone}
                                        className="flex items-center gap-2 px-8 py-3 bg-indigo-600 rounded-full font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20"
                                    >
                                        Proceed to Experience Timeline <ChevronRight size={18} />
                                    </button>
                                </div>
                            )}
                            {gameState.currentZone === 3 && (
                                <div className="flex flex-col items-center gap-12">
                                    <ExperienceTimeline />
                                    <button
                                        onClick={nextZone}
                                        className="flex items-center gap-2 px-8 py-3 bg-indigo-600 rounded-full font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20"
                                    >
                                        Open Contact Hub <ChevronRight size={18} />
                                    </button>
                                </div>
                            )}
                            {gameState.currentZone === 4 && (
                                <ContactHub />
                            )}
                        </motion.div>
                    </AnimatePresence>
                )}
            </main>

            {/* Background Decorations */}
            <MatrixBackground />
            <div className="fixed inset-0 pointer-events-none -z-10">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-600/5 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-slate-800/20 blur-[100px] rounded-full"></div>
            </div>
        </div>
    );
};

export default GameContainer;
