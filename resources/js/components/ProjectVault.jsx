import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ExternalLink,
    Github,
    Zap,
    Database,
    Shield,
    Layout,
    Cpu,
    TrendingUp,
    AlertTriangle,
    CheckCircle2,
    Lock
} from 'lucide-react';

const mockProjects = [
    {
        id: 1,
        title: "Nexus Inventory Engine",
        type: "Internal System",
        description: "Enterprise-grade inventory tracking with real-time sync across 15+ warehouses.",
        attentionGrabber: "Reduced stock discrepancy by 94% through custom FIFO logic.",
        stack: ["Laravel", "PostgreSQL", "Redis", "Docker"],
        metrics: { health: 98, performance: "Fast", security: "High" },
        impact: "Saved $200k/year in lost inventory overhead.",
        isLocked: false
    },
    {
        id: 2,
        title: "Mentorship Path-Finder",
        type: "EdTech Platform",
        description: "Matching engine for 10k+ users based on skill gaps and career trajectory.",
        attentionGrabber: "Zero-latency search using Elasticsearch & custom scoring algorithms.",
        stack: ["Node.js", "React", "Elasticsearch", "Tailwind"],
        metrics: { health: 92, performance: "Snap-Instant", security: "AES-256" },
        impact: "Connected 5,000+ mentors with students across 12 countries.",
        isLocked: false
    },
    {
        id: 3,
        title: "VaultGuard Transaction Core",
        type: "FinTech Infrastructure",
        description: "High-throughput payment processing engine with fraud detection hooks.",
        attentionGrabber: "Process 1k+ transactions per second on single-instance nodes.",
        stack: [".NET Core", "RabbitMQ", "Couchbase", "Azure"],
        metrics: { health: 100, performance: "Low Latency", security: "Maximum" },
        impact: "Processed $10M+ daily with 99.999% uptime.",
        isLocked: true
    },
    {
        id: 4,
        title: "EcoSmart Grid Controller",
        type: "IoT / Green-Tech",
        description: "Real-time energy consumption monitor with predictive load balancing.",
        attentionGrabber: "ML model predicting peak demand 4 hours ahead with 89% accuracy.",
        stack: ["Python", "Go", "InfluxDB", "Grafana"],
        metrics: { health: 85, performance: "Steady", security: "VPN-Only" },
        impact: "Reduced carbon footprint of trial sites by 12%.",
        isLocked: true
    },
    {
        id: 5,
        title: "Digital Dining QR Ops",
        type: "Service Industry",
        description: "Contactless ordering system with kitchen display management.",
        attentionGrabber: "Converted 80% of manual orders to digital in first 30 days.",
        stack: ["React Native", "Firebase", "Realtime DB"],
        metrics: { health: 95, performance: "Mobile-Optimized", security: "PCI Compliant" },
        impact: "Increased table turnover rate by 22%.",
        isLocked: false
    }
];

const ProjectCard = ({ project }) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className={`relative group bg-slate-800/40 border ${project.isLocked ? 'border-slate-700 opacity-75' : 'border-slate-700 hover:border-indigo-500/50'} rounded-2xl p-6 transition-all backdrop-blur-sm overflow-hidden`}
        >
            {/* Background Glow */}
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-indigo-500/10 blur-3xl group-hover:bg-indigo-500/20 transition-colors"></div>

            <div className="flex justify-between items-start mb-4">
                <div className="flex gap-2">
                    {project.stack.slice(0, 2).map(s => (
                        <span key={s} className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 bg-slate-700/50 rounded text-slate-400">
                            {s}
                        </span>
                    ))}
                </div>
                {project.isLocked ? (
                    <Lock size={16} className="text-slate-600" />
                ) : (
                    <div className="flex gap-3">
                        <Github size={18} className="text-slate-500 hover:text-white cursor-pointer" />
                        <ExternalLink size={18} className="text-slate-500 hover:text-white cursor-pointer" />
                    </div>
                )}
            </div>

            <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                {project.title}
                {!project.isLocked && <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>}
            </h3>

            <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                {project.description}
            </p>

            {/* Attention Grabber / Impact */}
            <div className="mb-6 p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500/50"></div>
                <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold mb-1 uppercase tracking-tight">
                    <TrendingUp size={12} /> Key Impact
                </div>
                <p className="text-white text-[13px] leading-snug">
                    {project.attentionGrabber}
                </p>
            </div>

            {/* System Health / Metrics */}
            <div className="grid grid-cols-2 gap-4 mt-auto">
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">System Health</span>
                    <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${project.metrics.health}%` }}
                            className={`h-full ${project.isLocked ? 'bg-slate-500' : 'bg-gradient-to-r from-indigo-500 to-cyan-500'}`}
                        />
                    </div>
                </div>
                <div className="flex items-baseline gap-1">
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest block mb-1">Status</span>
                    <span className="text-xs font-mono text-emerald-400">ONLINE</span>
                </div>
            </div>

            {project.isLocked && (
                <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="px-6 py-2 bg-indigo-600 rounded-full text-sm font-bold shadow-xl shadow-indigo-500/20 active:scale-95 transition-transform text-white">
                        Analyze System
                    </button>
                </div>
            )}
        </motion.div>
    );
};

const ProjectVault = () => {
    return (
        <div className="w-full">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div className="max-w-xl text-left">
                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mb-2">
                        Project_Archive.bin
                    </h2>
                    <p className="text-slate-400 text-sm italic">
                        Decompressed 5/5 classified modules. Select a node to view technical logs and architectural skeletons.
                    </p>
                </div>
                <div className="flex gap-4 p-2 bg-slate-800/30 rounded-xl border border-slate-700">
                    <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 rounded-lg">
                        <CheckCircle2 size={14} className="text-green-400" />
                        <span className="text-[10px] font-bold text-green-400">ALL SYSTEMS NOMINAL</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockProjects.map((project, idx) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <ProjectCard project={project} />
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ProjectVault;
