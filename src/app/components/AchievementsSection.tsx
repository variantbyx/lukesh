'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  TrophyIcon,
  CodeBracketSquareIcon,
  StarIcon,
  BoltIcon,
  AcademicCapIcon,
  FireIcon,
} from '@heroicons/react/24/outline';

interface StatItem {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  color: string;
  glowColor: string;
  icon: React.ReactNode;
  sublabel: string;
}

const STATS: StatItem[] = [
  {
    label: 'LeetCode Rating',
    value: 1697,
    suffix: '',
    color: 'text-accent',
    glowColor: 'rgba(255,230,0,0.6)',
    icon: <CodeBracketSquareIcon className="w-6 h-6" />,
    sublabel: 'Best rank #2578',
  },
  {
    label: 'Codeforces Rating',
    value: 1115,
    suffix: '',
    color: 'text-primary',
    glowColor: 'rgba(0,255,255,0.6)',
    icon: <BoltIcon className="w-6 h-6" />,
    sublabel: 'Best rank #3482',
  },
  {
    label: 'Projects Built',
    value: 7,
    suffix: '+',
    color: 'text-secondary',
    glowColor: 'rgba(168,85,247,0.6)',
    icon: <StarIcon className="w-6 h-6" />,
    sublabel: 'Production-grade systems',
  },
  {
    label: 'GPA',
    value: 8.47,
    suffix: '/10',
    color: 'text-accent',
    glowColor: 'rgba(255,230,0,0.6)',
    icon: <AcademicCapIcon className="w-6 h-6" />,
    sublabel: 'BIT Mesra CS',
  },
  {
    label: 'National Rank',
    value: 21,
    suffix: '',
    prefix: 'Top ',
    color: 'text-primary',
    glowColor: 'rgba(0,255,255,0.6)',
    icon: <TrophyIcon className="w-6 h-6" />,
    sublabel: 'HackQuest · 1100+ teams',
  },
  {
    label: 'Hackathons',
    value: 3,
    suffix: '+',
    color: 'text-secondary',
    glowColor: 'rgba(168,85,247,0.6)',
    icon: <FireIcon className="w-6 h-6" />,
    sublabel: 'Top finalist positions',
  },
];

const ACHIEVEMENTS = [
  {
    title: 'Google Big Code Challenge 2026',
    detail: 'Top 10% Semi-Finalist · Round 2 Qualifier · Top 1,500 nationwide',
    color: 'text-accent',
    borderColor: 'border-accent/30',
    dot: 'bg-accent',
  },
  {
    title: 'HackQuest National Rankings',
    detail: 'Ranked Top 21 nationally among 1,100+ competing teams',
    color: 'text-primary',
    borderColor: 'border-primary/30',
    dot: 'bg-primary',
  },
  {
    title: 'BITS Pilani Hyderabad ZENITH',
    detail: 'Selected among top 5 national teams from 500+ teams',
    color: 'text-secondary',
    borderColor: 'border-secondary/30',
    dot: 'bg-secondary',
  },
  {
    title: 'CodeChef 2-Star',
    detail: 'Peak rating 1416 · Best global rank #949',
    color: 'text-accent',
    borderColor: 'border-accent/30',
    dot: 'bg-accent',
  },
];

function AnimatedCounter({ value, suffix, prefix, color, glowColor, delay }: {
  value: number;
  suffix: string;
  prefix?: string;
  color: string;
  glowColor: string;
  delay: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const isDecimal = value % 1 !== 0;

  useEffect(() => {
    if (!isInView) return;
    const duration = 1800;
    const startTime = performance.now() + delay * 1000;
    let rafId: number;

    const animate = (currentTime: number) => {
      if (currentTime < startTime) {
        rafId = requestAnimationFrame(animate);
        return;
      }
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(isDecimal ? Math.round(value * eased * 100) / 100 : Math.round(value * eased));
      if (progress < 1) rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, delay, isDecimal]);

  return (
    <span
      ref={ref}
      className={`font-mono font-extrabold tabular-nums ${color}`}
      style={{ textShadow: `0 0 20px ${glowColor}` }}
    >
      {prefix}{isDecimal ? count.toFixed(2) : count}{suffix}
    </span>
  );
}

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <p className="font-mono text-xs text-accent tracking-widest mb-3">[ PERFORMANCE METRICS ]</p>
        <h2 className="font-sans font-extrabold leading-none tracking-tighter mb-4" style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}>
          IMPACT{' '}
          <span className="gradient-text-yellow">DASHBOARD</span>
        </h2>
        <p className="text-muted-foreground text-base max-w-xl leading-relaxed">
          Measurable outcomes across competitive programming, hackathons, and academic performance.
        </p>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 0.5, delay: i * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="glass-card rounded-2xl border border-border/60 p-5 text-center card-hover relative overflow-hidden group lg:col-span-1 md:col-span-1 col-span-1"
          >
            {/* Glow overlay on hover */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
              stat.color === 'text-primary' ? 'bg-primary/5' : stat.color === 'text-accent' ? 'bg-accent/5' : 'bg-secondary/5'
            } rounded-2xl`} />

            <div className={`relative z-10 flex justify-center mb-3 ${stat.color}`}>
              {stat.icon}
            </div>
            <div className="relative z-10 mb-1" style={{ fontSize: 'clamp(1.25rem, 3vw, 1.75rem)' }}>
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                prefix={stat.prefix}
                color={stat.color}
                glowColor={stat.glowColor}
                delay={i * 0.1}
              />
            </div>
            <p className="font-mono text-[10px] font-bold text-foreground/80 mb-1 tracking-wide">{stat.label}</p>
            <p className="font-mono text-[9px] text-muted-foreground">{stat.sublabel}</p>
          </motion.div>
        ))}
      </div>

      {/* Achievements list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ACHIEVEMENTS.map((achievement, i) => (
          <motion.div
            key={achievement.title}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={`glass-card rounded-xl border ${achievement.borderColor} p-5 card-hover`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-2 h-2 rounded-full ${achievement.dot} mt-1.5 shrink-0`} style={{
                boxShadow: achievement.color === 'text-primary' ? '0 0 8px rgba(0,255,255,0.8)' : achievement.color === 'text-accent' ? '0 0 8px rgba(255,230,0,0.8)' : '0 0 8px rgba(168,85,247,0.8)'
              }} />
              <div>
                <h3 className={`font-mono text-sm font-bold ${achievement.color} mb-1`}>{achievement.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{achievement.detail}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Certifications row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-6 glass-card rounded-xl border border-secondary/20 p-5"
      >
        <p className="font-mono text-[10px] text-secondary tracking-widest mb-3">CERTIFICATIONS</p>
        <div className="flex flex-wrap gap-3">
          {[
            'GFG 160 Days DSA Program',
            'Unity 2D Game Development (C#)',
            'Hack2Skill GenAI by GCloud',
          ].map((cert) => (
            <span
              key={cert}
              className="px-4 py-2 rounded-xl border border-secondary/20 text-sm font-medium text-foreground/80 bg-secondary/5 hover:border-secondary/50 hover:text-secondary transition-all duration-200"
            >
              {cert}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}