'use client';

import React, { useEffect, useRef, useState } from 'react';

import { ArrowDownTrayIcon, CodeBracketIcon, EnvelopeIcon } from '@heroicons/react/24/outline';

const TERMINAL_LINES = [
  { text: '> INITIALIZING PROFILE...', delay: 0, color: 'text-muted-foreground' },
  { text: '> LOADING SYSTEMS...', delay: 600, color: 'text-muted-foreground' },
  { text: '> STATUS: ONLINE', delay: 1200, color: 'text-primary' },
  { text: '> MODE: BUILDING INTELLIGENT SYSTEMS', delay: 1800, color: 'text-accent' },
  { text: '> READY.', delay: 2400, color: 'text-primary' },
];

const ROTATING_ROLES = [
  'Full-Stack Engineer',
  'AI/ML Developer',
  'Systems Builder',
  'DSA Enthusiast',
];

export default function HeroSection() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayRole, setDisplayRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  // Terminal lines reveal
  useEffect(() => {
    TERMINAL_LINES.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines((prev) => [...prev, i]);
      }, line.delay + 300);
    });
  }, []);

  // Typewriter effect
  useEffect(() => {
    const currentRole = ROTATING_ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex <= currentRole.length) {
      setDisplayRole(currentRole.slice(0, charIndex));
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 80);
    } else if (!isDeleting && charIndex > currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex > 0) {
      setDisplayRole(currentRole.slice(0, charIndex));
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 40);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((r) => (r + 1) % ROTATING_ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-6 overflow-hidden"
    >
      {/* Animated scan line */}
      <div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent pointer-events-none z-10"
        style={{ animation: 'scan-line 6s linear infinite', top: 0 }}
      />

      {/* Floating HUD cards — desktop only */}
      {/* Left HUD: Status Panel */}
      <div
        className="hidden xl:block absolute left-8 top-1/2 -translate-y-1/2 w-64 glass-card rounded-2xl p-5 border border-primary/20 hud-corners"
        style={{ animation: 'float-hud-1 9s ease-in-out infinite' }}
      >
        <div className="flex items-center gap-2 mb-4">
          <span className="status-online" />
          <span className="font-mono text-xs text-primary font-semibold tracking-widest">
            SYSTEM STATUS
          </span>
        </div>
        <div className="space-y-3">
          {[
            { label: 'AVAILABILITY', value: 'Open to Internships', color: 'text-primary' },
            { label: 'CURRENT FOCUS', value: 'AI/ML + Full Stack', color: 'text-accent' },
            { label: 'LOCATION', value: 'Ranchi, India', color: 'text-secondary' },
            { label: 'GPA', value: '8.47 / 10.0', color: 'text-primary' },
          ].map((item) => (
            <div
              key={item.label}
              className="border-b border-border/40 pb-2 last:border-0 last:pb-0"
            >
              <p className="font-mono text-[10px] text-muted-foreground tracking-widest mb-0.5">
                {item.label}
              </p>
              <p className={`font-mono text-xs font-semibold ${item.color}`}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right HUD: Stack Panel */}
      <div
        className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2 w-60 glass-card rounded-2xl p-5 border border-secondary/20"
        style={{ animation: 'float-hud-2 11s ease-in-out infinite 1.5s' }}
      >
        <div className="flex items-center gap-2 mb-4">
          <CodeBracketIcon className="w-4 h-4 text-secondary" />
          <span className="font-mono text-xs text-secondary font-semibold tracking-widest">
            CORE STACK
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            'C++',
            'JavaScript',
            'Python',
            'React',
            'Node.js',
            'FastAPI',
            'MongoDB',
            'PostgreSQL',
            'Docker',
            'AWS S3',
          ].map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 font-mono text-[10px] font-medium rounded border border-secondary/30 text-secondary bg-secondary/5"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom HUD: Terminal intro — positioned below main text */}
      <div
        className="hidden lg:block absolute bottom-20 right-8 w-72 glass-card rounded-xl p-4 border border-accent/20"
        style={{ animation: 'float-hud-3 13s ease-in-out infinite 3s' }}
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-accent" />
          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
          <span className="font-mono text-xs text-muted-foreground ml-2">lukesh@dev:~$</span>
        </div>
        <div className="space-y-1">
          {TERMINAL_LINES.map((line, i) => (
            <div
              key={i}
              className={`font-mono text-[11px] transition-all duration-500 ${
                visibleLines.includes(i) ? 'opacity-100' : 'opacity-0'
              } ${line.color}`}
            >
              {line.text}
            </div>
          ))}
          {visibleLines.length === TERMINAL_LINES.length && (
            <div className="font-mono text-[11px] text-primary flex items-center gap-1 mt-1">
              <span>{'>'}</span>
              <span className="terminal-cursor" />
            </div>
          )}
        </div>
      </div>

      {/* Main hero content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/30 mb-8">
          <span className="status-online" />
          <span className="font-mono text-xs text-primary font-semibold tracking-widest">
            BIT MESRA · CS · 2027
          </span>
        </div>

        {/* Main name — massive typography */}
        <h1
          className="font-sans font-extrabold leading-none tracking-tighter mb-4 glitch-text"
          data-text="LUKESH"
          style={{ fontSize: 'clamp(4rem, 14vw, 10rem)' }}
        >
          <span className="gradient-text-cyan">LUKESH</span>
        </h1>
        <h1
          className="font-sans font-extrabold leading-none tracking-tighter mb-6"
          style={{ fontSize: 'clamp(4rem, 14vw, 10rem)' }}
        >
          <span className="text-foreground/90">PODDAR</span>
        </h1>

        {/* Animated role */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
          <div className="font-mono text-lg md:text-2xl font-semibold text-primary min-h-[1.8rem] flex items-center">
            <span>{displayRole}</span>
            <span className="terminal-cursor ml-1" />
          </div>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
        </div>

        {/* Tagline */}
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10 font-medium">
          Building intelligent systems at the intersection of{' '}
          <span className="text-primary font-semibold">AI/ML</span>,{' '}
          <span className="text-accent font-semibold">Full-Stack Engineering</span>, and{' '}
          <span className="text-secondary font-semibold">Algorithmic Problem Solving</span>.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {/* Resume */}
          <a
            href="/assets/Lukesh_Poddar.pdf"
            download="Lukesh_Poddar.pdf"
            className="group flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-mono font-semibold text-sm rounded-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] border border-primary/50 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="Download Resume"
          >
            <ArrowDownTrayIcon className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            RESUME
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/variantbyx"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 glass-card text-foreground font-mono font-semibold text-sm rounded-lg hover:border-primary/40 hover:text-primary transition-all duration-300 border border-border min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            GITHUB
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/lukeshpoddar"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 glass-card text-foreground font-mono font-semibold text-sm rounded-lg hover:border-secondary/40 hover:text-secondary transition-all duration-300 border border-border min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LINKEDIN
          </a>

          {/* Contact */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-6 py-3 border border-accent/40 text-accent font-mono font-semibold text-sm rounded-lg hover:bg-accent/10 transition-all duration-300 hover:border-accent/70 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <EnvelopeIcon className="w-4 h-4" />
            CONTACT
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center gap-2 opacity-60">
          <span className="font-mono text-xs text-muted-foreground tracking-widest">
            SCROLL TO EXPLORE
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-primary/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
