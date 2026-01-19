import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
    Calendar,
    Briefcase,
    GraduationCap,
    Trophy,
    ChevronLeft,
    ChevronRight,
    SearchX,
    Lightbulb,
    Terminal
} from 'lucide-react';

const experienceData = [
    {
        year: '2024 - Present',
        title: 'Senior Full-Stack Engineer',
        company: 'Global FinTech Solutions',
        description: 'Leading the development of a high-throughput payment gateway servicing over 1M daily transactions.',
        achievements: [
            'Architected microservices transition reducing latency by 40%.',
            'Implemented zero-downtime deployment pipelines.',
            'Mentored a team of 5 junior/mid-level developers.'
        ],
        lesson: 'Scale requires simplicity. Complexity is the enemy of uptime.',
        icon: <Briefcase />
    },
    {
        year: '2022 - 2024',
        title: 'Software Engineer II',
        company: 'Automation Core Inc.',
        description: 'Developed internal ERP systems and AI-driven workflow automation tools.',
        achievements: [
            'Automated 80% of manual data entry tasks for the logistics department.',
            'Optimized PostgreSQL queries saving $5k/month in AWS RDS costs.',
            'Built a reusable internal UI component library.'
        ],
        lesson: 'Automate the boring stuff first. The value is in the time saved.',
        icon: <Briefcase />
    },
    {
        year: '2021 - 2022',
        title: 'Full-Stack Developer',
        company: 'Retail Systems MVP',
        description: 'Rapidly prototyped and launched a multi-vendor marketplace platform.',
        achievements: [
            'Launched MVP in just 10 weeks from concept to production.',
            'Integrated 5+ third-party payment and shipping APIs.',
            'Designed mobile-first responsive interfaces.'
        ],
        lesson: 'Speed is good, but maintainable speed is better.',
        icon: <Briefcase />
    },
    {
        year: '2019 - 2021',
        title: 'Junior Developer',
        company: 'TechStart Lab',
        description: 'Assisted in building custom CRM solutions and small business websites.',
        achievements: [
            'Refactored legacy VB.NET code to C# / .NET Core.',
            'Developed 50+ custom WordPress themes and plugins.',
            'Mastered the fundamentals of Git and SQL.'
        ],
        lesson: 'Dont be afraid to delete code. Less is often more.',
        icon: <Terminal size={20} />
    }
];

const ExperienceTimeline = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const containerRef = useRef(null);

    const nextStep = () => setActiveIndex(prev => Math.min(prev + 1, experienceData.length - 1));
    const prevStep = () => setActiveIndex(prev => Math.max(prev - 1, 0));

    return (
        <div className="w-full max-w-6xl mx-auto py-12 px-4">
            <div className="flex flex-col items-center mb-16 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-[10px] font-black tracking-widest uppercase mb-4">
                    <Calendar size={12} fill="currentColor" /> Career Path
                </div>
                <h2 className="text-4xl font-extrabold text-white mb-2 tracking-tight">
                    Experience_Timeline.log
                </h2>
                <p className="text-slate-400 text-sm italic max-w-md">
                    Sequential career milestones decrypted. Click navigation controls to traverse the timeline.
                </p>
            </div>

            <div className="relative">
                {/* Timeline Progress Bar */}
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-800 -translate-y-1/2 z-0 hidden md:block">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(activeIndex / (experienceData.length - 1)) * 100}%` }}
                        className="h-full bg-indigo-500"
                    />
                </div>

                {/* Steps Navigation */}
                <div className="flex justify-between items-center mb-12 relative z-10 overflow-x-auto pb-4 gap-4 px-2 scrollbar-hide">
                    {experienceData.map((exp, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIndex(idx)}
                            className={`flex-shrink-0 flex flex-col items-center gap-3 group outline-none`}
                        >
                            <span className={`text-[10px] font-mono font-bold tracking-tighter transition-colors ${activeIndex === idx ? 'text-indigo-400' : 'text-slate-600'}`}>
                                {exp.year.split(' ')[0]}
                            </span>
                            <div className={`w-4 h-4 rounded-full border-2 transition-all duration-500 
                                ${activeIndex === idx ? 'bg-indigo-500 border-indigo-400 scale-125 shadow-lg shadow-indigo-500/40' : 'bg-slate-900 border-slate-700 group-hover:border-slate-500'}
                            `} />
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="relative min-h-[400px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="bg-slate-800/30 border border-slate-700/50 rounded-3xl p-8 backdrop-blur-md relative overflow-hidden"
                        >
                            {/* Decorative Icon */}
                            <div className="absolute -right-8 -bottom-8 text-slate-700/10 rotate-12">
                                {React.cloneElement(experienceData[activeIndex].icon, { size: 160 })}
                            </div>

                            <div className="flex flex-col md:flex-row gap-8 relative z-10">
                                <div className="md:w-1/3">
                                    <span className="inline-block px-3 py-1 bg-indigo-500/10 rounded-lg text-indigo-400 text-xs font-bold mb-4">
                                        {experienceData[activeIndex].year}
                                    </span>
                                    <h3 className="text-2xl font-bold text-white mb-1 leading-tight">
                                        {experienceData[activeIndex].title}
                                    </h3>
                                    <p className="text-indigo-400/80 font-semibold text-sm mb-4">
                                        {experienceData[activeIndex].company}
                                    </p>
                                    <p className="text-slate-400 text-sm leading-relaxed mb-6 italic border-l-2 border-slate-700 pl-4">
                                        "{experienceData[activeIndex].description}"
                                    </p>

                                    {/* Lessons Learned Card */}
                                    <motion.div
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-4 mt-auto"
                                    >
                                        <div className="flex items-center gap-2 text-amber-500 text-[10px] font-black uppercase tracking-widest mb-2">
                                            <Lightbulb size={12} fill="currentColor" /> Lesson Learned
                                        </div>
                                        <p className="text-slate-300 text-xs leading-snug">
                                            {experienceData[activeIndex].lesson}
                                        </p>
                                    </motion.div>
                                </div>

                                <div className="md:w-2/3">
                                    <h4 className="text-white text-xs font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                        <Trophy size={14} className="text-amber-500" /> Key_Achievements
                                    </h4>
                                    <div className="space-y-4">
                                        {experienceData[activeIndex].achievements.map((item, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ x: 20, opacity: 0 }}
                                                animate={{ x: 0, opacity: 1 }}
                                                transition={{ delay: 0.3 + (i * 0.1) }}
                                                className="flex gap-3 group"
                                            >
                                                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-500 group-hover:scale-150 transition-transform shadow-lg shadow-indigo-500/20 flex-shrink-0" />
                                                <p className="text-slate-300 text-[13px] leading-relaxed group-hover:text-white transition-colors">
                                                    {item}
                                                </p>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="flex justify-center gap-4 mt-8">
                        <button
                            onClick={prevStep}
                            disabled={activeIndex === 0}
                            className="p-3 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all border border-slate-700"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={nextStep}
                            disabled={activeIndex === experienceData.length - 1}
                            className="p-3 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all border border-slate-700"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExperienceTimeline;
