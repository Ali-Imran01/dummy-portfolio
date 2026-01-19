import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Terminal = ({ onCommand }) => {
    const [history, setHistory] = useState([
        { type: 'info', content: 'Hidden Resume System v1.0.4' },
        { type: 'info', content: 'Type "help" for a list of available commands.' },
        { type: 'info', content: '' }
    ]);
    const [input, setInput] = useState('');
    const scrollRef = useRef(null);

    const commands = {
        help: () => 'Available commands: whois, role, tagline, skills, projects, timeline, contact, clear, help',
        whois: (args) => {
            if (args === 'arif') {
                return 'Arif N. - Full-Stack Software Engineer with 5+ years of experience in FinTech and Automation.';
            }
            return 'Usage: whois [name]. Try "whois arif"';
        },
        role: () => 'Full-Stack Software Engineer',
        tagline: () => 'Building robust, scalable systems with a focus on automation and user experience.',

        skills: () => 'Loading Skills Lab...',
        projects: () => 'Opening Project Vault... Archiving 5 classified systems found in database.',
        timeline: () => 'Accessing Career Logs... Decrypting 5+ years of career progression.',
        contact: () => 'System decryption complete. Transmitting contact portal credentials...',

        clear: () => {
            setHistory([]);
            return null;
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            const trimmedInput = input.trim();
            if (!trimmedInput) return;

            const [cmd, ...args] = trimmedInput.split(' ');
            const result = commands[cmd] ? commands[cmd](args.join(' ')) : `Command not found: ${cmd}. Type "help" for assistance.`;

            if (result !== null) {
                setHistory(prev => [...prev, { type: 'command', content: trimmedInput }, { type: 'response', content: result }]);
            }

            setInput('');

            if (onCommand) {
                onCommand(cmd, args);
            }
        }
    };

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history]);

    return (
        <div
            ref={scrollRef}
            className="w-full h-full overflow-y-auto p-4 font-mono text-sm sm:text-base scrollbar-hide"
        >
            {history.map((line, idx) => (
                <div key={idx} className="mb-1 leading-relaxed">
                    {line.type === 'command' && (
                        <span className="text-indigo-400 font-bold">$ {line.content}</span>
                    )}
                    {line.type === 'response' && (
                        <span className="text-slate-300">{line.content}</span>
                    )}
                    {line.type === 'info' && (
                        <span className="text-slate-500 italic">{line.content}</span>
                    )}
                </div>
            ))}
            <div className="flex items-center gap-2 mt-2">
                <span className="text-indigo-400 font-bold">$</span>
                <input
                    autoFocus
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-transparent border-none outline-none text-white caret-indigo-500"
                />
            </div>
        </div>
    );
};

export default Terminal;
