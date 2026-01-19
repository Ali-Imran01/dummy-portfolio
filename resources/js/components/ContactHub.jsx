import React from 'react';
import { motion } from 'framer-motion';
import {
    Mail,
    Linkedin,
    Github,
    FileText,
    Send,
    Sparkles,
    CheckCircle,
    UserCircle,
    Copy,
    Share2
} from 'lucide-react';

const ContactHub = () => {
    const socialLinks = [
        { label: 'LinkedIn', icon: <Linkedin size={20} />, href: '#', color: 'bg-[#0077b5]' },
        { label: 'GitHub', icon: <Github size={20} />, href: '#', color: 'bg-[#333]' },
        { label: 'Email', icon: <Mail size={20} />, href: 'mailto:contact@example.com', color: 'bg-indigo-600' }
    ];

    const [copied, setCopied] = React.useState(false);

    const copyToClipboard = (text) => {
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } else {
            // Fallback for non-secure contexts
            const textArea = document.createElement("textarea");
            textArea.value = text;
            textArea.style.position = "fixed";
            textArea.style.left = "-9999px";
            textArea.style.top = "0";
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                document.execCommand('copy');
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            } catch (err) {
                console.error('Fallback: Oops, unable to copy', err);
            }
            document.body.removeChild(textArea);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <div className="flex flex-col items-center mb-16 text-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500 mb-6"
                >
                    <CheckCircle size={32} />
                </motion.div>
                <h2 className="text-4xl font-extrabold text-white mb-2 tracking-tight">
                    RESUME_UNLOCKED.bin
                </h2>
                <p className="text-slate-400 text-sm max-w-md">
                    You've successfully traversed the hidden layers. The system core is now accessible. Secure your copy of the full dossier below.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {/* Left Side: Identity & Bio */}
                <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="bg-slate-800/30 border border-slate-700/50 rounded-3xl p-8 backdrop-blur-md"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                            <UserCircle size={40} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Arif N.</h3>
                            <p className="text-indigo-400 text-sm font-semibold">Senior Software Engineer</p>
                        </div>
                    </div>

                    <p className="text-slate-300 text-sm leading-relaxed mb-8">
                        I build high-performance systems and intuitive user experiences. Currently looking for high-impact opportunities in FinTech, AI, or Automation.
                    </p>

                    <div className="space-y-3">
                        {socialLinks.map(link => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="flex items-center justify-between p-3 rounded-xl bg-slate-900/50 border border-slate-700/50 hover:bg-slate-800 hover:border-indigo-500/50 transition-all group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${link.color} text-white`}>
                                        {link.icon}
                                    </div>
                                    <span className="text-white text-sm font-bold">{link.label}</span>
                                </div>
                                <Send size={14} className="text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                            </a>
                        ))}
                    </div>
                </motion.div>

                {/* Right Side: Resume Download & Quick Action */}
                <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="flex flex-col gap-6"
                >
                    <div className="bg-indigo-600 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-2xl shadow-indigo-500/30 group">
                        <motion.div
                            whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                            className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-6 backdrop-blur-sm"
                        >
                            <FileText size={40} />
                        </motion.div>
                        <h3 className="text-2xl font-bold text-white mb-2">Technical Dossier</h3>
                        <p className="text-indigo-100/70 text-sm mb-8">
                            Complete record of certifications, stack proficiency, and professional track record.
                        </p>
                        <button className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-indigo-50 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
                            Download PDF <Share2 size={16} />
                        </button>
                    </div>

                    <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-md">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Share_Profile</span>
                            <Sparkles size={14} className="text-amber-500" />
                        </div>
                        <div className="flex gap-2">
                            <input
                                readOnly
                                value="mailto:contact@example.com"
                                className="flex-1 bg-slate-900/50 border border-slate-700/50 rounded-lg px-3 py-2 text-xs text-slate-400 font-mono outline-none"
                            />
                            <button
                                onClick={() => copyToClipboard('contact@example.com')}
                                className={`p-2 rounded-lg transition-all flex items-center gap-2 ${copied ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-300 hover:text-white'}`}
                            >
                                {copied ? (
                                    <>
                                        <span className="text-[10px] font-bold">COPIED</span>
                                        <CheckCircle size={16} />
                                    </>
                                ) : (
                                    <Copy size={16} />
                                )}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>

            <p className="text-center text-slate-500 text-[10px] font-mono mt-12 opacity-50 uppercase tracking-widest">
                system_hidden_v1.0.4 // thank_you_for_navigating
            </p>
        </div>
    );
};

export default ContactHub;
