import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Code2,
    FileJson,
    Layers,
    Server,
    Smartphone,
    Terminal,
    Workflow,
    ShieldCheck,
    Star,
    Zap,
    ChevronDown
} from 'lucide-react';

const skillData = [
    {
        id: 'backend',
        title: 'Backend Mastery',
        icon: <Server size={24} />,
        level: 8,
        xp: 85,
        color: 'indigo',
        subSkills: [
            { name: 'Laravel', level: 9, description: 'Advanced MVC, Eloquent, & Service Providers' },
            { name: 'Node.js', level: 7, description: 'Asynchronous event-driven architecture' },
            { name: 'PostgreSQL', level: 8, description: 'Query optimization & relational design' },
            { name: 'Redis', level: 6, description: 'Caching patterns & pub/sub messaging' }
        ]
    },
    {
        id: 'frontend',
        title: 'Frontend Weaver',
        icon: <Layers size={24} />,
        level: 9,
        xp: 92,
        color: 'cyan',
        subSkills: [
            { name: 'React', level: 9, description: 'Hooks, Context API, & Performance tuning' },
            { name: 'Tailwind CSS', level: 10, description: 'Utility-first design & custom design systems' },
            { name: 'Framer Motion', level: 8, description: 'Declarative animations & gesture handling' },
            { name: 'Architecture', level: 7, description: 'Modular & scalable UI components' }
        ]
    },
    {
        id: 'devops',
        title: 'Cloud Architect',
        icon: <Workflow size={24} />,
        level: 6,
        xp: 45,
        color: 'emerald',
        subSkills: [
            { name: 'Docker', level: 7, description: 'Containerization & orchestration' },
            { name: 'CI/CD', level: 6, description: 'GitHub Actions & automated deployments' },
            { name: 'AWS/Azure', level: 5, description: 'Cloud infrastructure & serverless' }
        ]
    }
];

const SkillNode = ({ category, isExpanded, onToggle }) => {
    return (
        <motion.div
            layout
            className={`bg-slate-800/50 border border-slate-700/50 rounded-2xl overflow-hidden backdrop-blur-md transition-all ${isExpanded ? 'ring-2 ring-indigo-500/30' : ''}`}
        >
            <div
                onClick={onToggle}
                className="p-6 cursor-pointer flex items-center justify-between hover:bg-slate-700/30 transition-colors"
            >
                <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-${category.color}-500/10 flex items-center justify-center text-${category.color}-400 ring-1 ring-${category.color}-500/20`}>
                        {category.icon}
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-white">{category.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] uppercase font-black text-slate-500 tracking-widest">Level</span>
                            <span className="text-xs font-mono text-indigo-400 font-bold">{category.level}</span>
                            <div className="w-20 h-1 bg-slate-700 rounded-full overflow-hidden ml-2">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${category.xp}%` }}
                                    className={`h-full bg-${category.color}-500`}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                >
                    <ChevronDown className="text-slate-500" />
                </motion.div>
            </div>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-slate-700/50 px-6 pb-6 bg-slate-900/20"
                    >
                        <div className="space-y-4 pt-4">
                            {category.subSkills.map((sub, idx) => (
                                <motion.div
                                    key={sub.name}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="group"
                                >
                                    <div className="flex justify-between items-end mb-1">
                                        <span className="text-sm font-medium text-slate-200">{sub.name}</span>
                                        <span className="text-[10px] font-mono text-slate-500 group-hover:text-indigo-400 transition-colors">Lv. {sub.level} / 10</span>
                                    </div>
                                    <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(sub.level / 10) * 100}%` }}
                                            className={`h-full bg-gradient-to-r from-slate-600 to-${category.color}-500`}
                                        />
                                    </div>
                                    <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed italic">
                                        {sub.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const SkillTree = () => {
    const [expandedCategory, setExpandedCategory] = useState('backend');

    return (
        <div className="max-w-4xl mx-auto py-12">
            <div className="flex flex-col items-center mb-12 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-[10px] font-black tracking-widest uppercase mb-4">
                    <Zap size={12} fill="currentColor" /> Mastery Profile
                </div>
                <h2 className="text-4xl font-extrabold text-white mb-2 leading-tight">
                    Technique Tree
                </h2>
                <p className="text-slate-400 text-sm max-w-lg">
                    Interact with the logic branches to decrypt implementation depth.
                    Higher levels indicate production-tested seniority.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {skillData.map((category) => (
                    <SkillNode
                        key={category.id}
                        category={category}
                        isExpanded={expandedCategory === category.id}
                        onToggle={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)}
                    />
                ))}
            </div>

            {/* Achievement Footer */}
            <div className="mt-16 pt-8 border-t border-slate-800/50 flex flex-wrap justify-center gap-6 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500">
                        <Star size={18} fill="currentColor" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-500 uppercase">Legacy Status</p>
                        <p className="text-xs font-bold text-white">5+ Years Active</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-500">
                        <Terminal size={18} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-500 uppercase">Full Stack</p>
                        <p className="text-xs font-bold text-white">Multi-Language Expert</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SkillTree;
