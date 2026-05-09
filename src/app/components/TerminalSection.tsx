'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const COMMANDS: Record<string, string[]> = {
  whoami: [
    '  Lukesh Poddar',
    '  CS @ BIT Mesra (2023–2027) · GPA: 8.47/10.0',
    '  Full-Stack Engineer · AI/ML Developer · DSA Enthusiast',
    '  Building production-grade systems since 2021',
  ],
  stack: [
    '  Languages  : C++, JavaScript, Python, SQL, TypeScript',
    '  Frontend   : React.js, Tailwind CSS, HTML5/CSS3',
    '  Backend    : Node.js, Express.js, FastAPI, REST APIs',
    '  AI/ML      : Scikit-learn, XGBoost, SentenceTransformers, SHAP',
    '  Databases  : MongoDB, PostgreSQL, MySQL, Redis',
    '  DevOps     : Docker, Git, AWS S3, Vercel, Render',
  ],
  current_focus: [
    '  → Deepening AI/ML: LLM fine-tuning, RAG pipelines',
    '  → System design: distributed systems, microservices',
    '  → Competitive programming: CF rating push to 1200+',
    '  → Targeting top-tier internships for Summer 2026',
  ],
  projects: [
    '  [1] WalmartGuard       — Fraud detection · XGBoost · 99.25% AUC',
    '  [2] Custom VCS         — Git-inspired VCS · 5-algo plagiarism engine',
    '  [3] AI Chat App        — LLM chat · streaming · multi-model',
    '  [4] SHL Rec Engine     — NLP recommendation · TF-IDF + transformers',
    '  [5] Trading Platform   — Real-time · WebSocket · Zerodha-inspired',
    '  [6] Hotel Booking      — Full-stack · geolocation · Airbnb-style',
    '  [7] AI Thumbnail Gen   — Stable Diffusion · batch processing',
  ],
  contact: [
    '  Email    : lukeshpoddar.dev@gmail.com',
    '  Phone    : +91-9304616289',
    '  GitHub   : github.com/lukeshpoddar',
    '  LinkedIn : linkedin.com/in/lukeshpoddar',
    '  LeetCode : leetcode.com/lukeshpoddar',
    '  Codeforces: codeforces.com/lukeshpoddar',
  ],
  achievements: [
    '  ★ Google Big Code 2026  — Top 10% · Round 2 · Top 1,500 nationwide',
    '  ★ HackQuest             — Top 21 nationally · 1,100+ teams',
    '  ★ BITS Pilani ZENITH    — Top 5 national teams · 500+ teams',
    '  ★ LeetCode              — Rating 1697 · Best rank #2578',
    '  ★ Codeforces            — Rating 1115 · Best rank #3482',
    '  ★ CodeChef              — 2-Star · Rating 1416 · Global rank #949',
  ],
  help: [
    '  Available commands:',
    '  whoami          — About me',
    '  stack           — Technical skills',
    '  current_focus   — What I\'m working on',
    '  projects        — All projects',
    '  achievements    — Awards & rankings',
    '  contact         — Get in touch',
    '  clear           — Clear terminal',
  ],
};

interface HistoryEntry {
  type: 'input' | 'output' | 'error';
  lines: string[];
}

export default function TerminalSection() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>([
    { type: 'output', lines: ['  Welcome to LukeshDev Terminal v1.0.0', '  Type "help" for available commands.', ''] },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    setCommandHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    const newHistory: HistoryEntry[] = [
      ...history,
      { type: 'input', lines: [`lukesh@dev:~$ ${trimmed}`] },
    ];

    if (trimmed === 'clear') {
      setHistory([{ type: 'output', lines: ['  Terminal cleared.', ''] }]);
      setInput('');
      return;
    }

    if (COMMANDS[trimmed]) {
      newHistory.push({ type: 'output', lines: COMMANDS[trimmed] });
    } else {
      newHistory.push({
        type: 'error',
        lines: [`  command not found: ${trimmed}`, '  Type "help" for available commands.'],
      });
    }

    setHistory(newHistory);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const newIndex = Math.min(historyIndex + 1, commandHistory.length - 1);
      setHistoryIndex(newIndex);
      setInput(commandHistory[newIndex] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const newIndex = Math.max(historyIndex - 1, -1);
      setHistoryIndex(newIndex);
      setInput(newIndex === -1 ? '' : commandHistory[newIndex] || '');
    }
  };

  return (
    <section id="terminal" className="py-20 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <p className="font-mono text-xs text-primary tracking-widest mb-3">[ SYSTEM CONSOLE ]</p>
        <h2 className="font-sans font-extrabold leading-none tracking-tighter mb-4" style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}>
          INTERACTIVE{' '}
          <span className="gradient-text-cyan">TERMINAL</span>
        </h2>
        <p className="text-muted-foreground text-base max-w-xl leading-relaxed">
          Query my profile directly. Type <span className="text-primary font-mono">help</span> to see available commands.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="glass-card rounded-2xl border border-primary/20 overflow-hidden hud-corners"
      >
        {/* Terminal title bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-border/40 bg-muted/30">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-accent/80" />
            <div className="w-3 h-3 rounded-full bg-primary/80" />
          </div>
          <span className="font-mono text-xs text-muted-foreground">lukesh@dev: ~/portfolio</span>
          <div className="flex items-center gap-2">
            <span className="status-online" />
            <span className="font-mono text-[10px] text-primary">LIVE</span>
          </div>
        </div>

        {/* Terminal body */}
        <div
          ref={terminalRef}
          className="p-5 min-h-[320px] max-h-[480px] overflow-y-auto font-mono text-sm"
          onClick={() => inputRef.current?.focus()}
          role="log"
          aria-label="Terminal output"
          aria-live="polite"
        >
          {history.map((entry, i) => (
            <div key={i} className="mb-1">
              {entry.lines.map((line, j) => (
                <div
                  key={j}
                  className={`leading-relaxed whitespace-pre-wrap ${
                    entry.type === 'input' ?'text-primary font-semibold'
                      : entry.type === 'error' ?'text-red-400' :'text-foreground/80'
                  }`}
                >
                  {line}
                </div>
              ))}
            </div>
          ))}

          {/* Input line */}
          <div className="flex items-center gap-2 mt-2">
            <span className="text-primary font-semibold shrink-0">lukesh@dev:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent text-foreground outline-none caret-primary font-mono text-sm min-w-0"
              autoComplete="off"
              spellCheck={false}
              aria-label="Terminal input"
              placeholder=""
            />
            <span className="terminal-cursor shrink-0" aria-hidden="true" />
          </div>
        </div>

        {/* Quick commands */}
        <div className="px-5 py-3 border-t border-border/40 bg-muted/20">
          <p className="font-mono text-[10px] text-muted-foreground mb-2 tracking-widest">QUICK COMMANDS</p>
          <div className="flex flex-wrap gap-2">
            {Object.keys(COMMANDS).map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCommand(cmd)}
                className="px-3 py-1.5 font-mono text-xs rounded-lg border border-primary/20 text-primary hover:bg-primary/10 hover:border-primary/50 transition-all duration-200 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}