'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface SkillCategory {
  id: string;
  label: string;
  color: string;
  borderColor: string;
  bgColor: string;
  skills: { name: string; level: number }[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'LANGUAGES',
    color: 'text-primary',
    borderColor: 'border-primary/30',
    bgColor: 'bg-primary/5',
    skills: [
      { name: 'C++', level: 88 },
      { name: 'JavaScript', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'SQL', level: 82 },
      { name: 'TypeScript', level: 80 },
    ],
  },
  {
    id: 'frontend',
    label: 'FRONTEND',
    color: 'text-accent',
    borderColor: 'border-accent/30',
    bgColor: 'bg-accent/5',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'HTML5 / CSS3', level: 88 },
      { name: 'Recharts', level: 75 },
      { name: 'Zustand', level: 78 },
    ],
  },
  {
    id: 'backend',
    label: 'BACKEND',
    color: 'text-secondary',
    borderColor: 'border-secondary/30',
    bgColor: 'bg-secondary/5',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 87 },
      { name: 'FastAPI', level: 85 },
      { name: 'REST APIs', level: 90 },
      { name: 'WebSocket', level: 80 },
    ],
  },
  {
    id: 'aiml',
    label: 'AI / ML',
    color: 'text-primary',
    borderColor: 'border-primary/30',
    bgColor: 'bg-primary/5',
    skills: [
      { name: 'Scikit-learn', level: 84 },
      { name: 'XGBoost', level: 82 },
      { name: 'SentenceTransformers', level: 78 },
      { name: 'NumPy / Pandas', level: 88 },
      { name: 'SHAP / LangChain', level: 75 },
    ],
  },
  {
    id: 'databases',
    label: 'DATABASES',
    color: 'text-accent',
    borderColor: 'border-accent/30',
    bgColor: 'bg-accent/5',
    skills: [
      { name: 'MongoDB', level: 87 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'MySQL', level: 80 },
      { name: 'Redis', level: 75 },
      { name: 'AWS S3', level: 78 },
    ],
  },
  {
    id: 'devops',
    label: 'TOOLS & DEVOPS',
    color: 'text-secondary',
    borderColor: 'border-secondary/30',
    bgColor: 'bg-secondary/5',
    skills: [
      { name: 'Docker / Compose', level: 82 },
      { name: 'Git / GitHub', level: 90 },
      { name: 'Vercel / Render', level: 85 },
      { name: 'Jest / Pytest', level: 78 },
      { name: 'VS Code / Jupyter', level: 90 },
    ],
  },
];

const CS_FUNDAMENTALS = ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Operating Systems', 'DBMS', 'Computer Networks', 'System Design'];

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-foreground/80 font-medium">{name}</span>
        <span className={`font-mono text-[10px] font-bold ${color}`}>{level}%</span>
      </div>
      <div className="h-1 bg-muted rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${
            color === 'text-primary' ?'bg-gradient-to-r from-primary to-secondary'
              : color === 'text-accent' ?'bg-gradient-to-r from-accent to-primary' :'bg-gradient-to-r from-secondary to-primary'
          }`}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ boxShadow: color === 'text-primary' ? '0 0 8px rgba(0,255,255,0.5)' : color === 'text-accent' ? '0 0 8px rgba(255,230,0,0.5)' : '0 0 8px rgba(168,85,247,0.5)' }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <p className="font-mono text-xs text-secondary tracking-widest mb-3">[ SKILL MATRIX ]</p>
        <h2 className="font-sans font-extrabold leading-none tracking-tighter mb-4" style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}>
          TECH{' '}
          <span className="gradient-text-cyan">ARSENAL</span>
        </h2>
        <p className="text-muted-foreground text-base max-w-xl leading-relaxed">
          A full-spectrum engineering toolkit spanning systems, AI/ML, and product development.
        </p>
      </motion.div>

      {/* Skills grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {SKILL_CATEGORIES.map((cat, catIdx) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.6, delay: catIdx * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={`glass-card rounded-2xl border ${cat.borderColor} p-6 card-hover relative overflow-hidden`}
          >
            {/* Corner accent */}
            <div className={`absolute top-0 right-0 w-16 h-16 ${cat.bgColor} rounded-bl-3xl opacity-40`} />

            <div className="flex items-center gap-2 mb-5">
              <div className={`w-2 h-2 rounded-full ${cat.color.replace('text-', 'bg-')}`} style={{
                boxShadow: cat.color === 'text-primary' ? '0 0 8px rgba(0,255,255,0.8)' : cat.color === 'text-accent' ? '0 0 8px rgba(255,230,0,0.8)' : '0 0 8px rgba(168,85,247,0.8)'
              }} />
              <h3 className={`font-mono text-xs font-bold tracking-widest ${cat.color}`}>{cat.label}</h3>
            </div>

            <div className="space-y-4">
              {cat.skills.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={cat.color}
                  delay={catIdx * 0.08 + i * 0.1}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* CS Fundamentals */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card rounded-2xl border border-primary/20 p-6"
      >
        <div className="flex items-center gap-2 mb-5">
          <div className="w-2 h-2 rounded-full bg-primary" style={{ boxShadow: '0 0 8px rgba(0,255,255,0.8)' }} />
          <h3 className="font-mono text-xs font-bold tracking-widest text-primary">CS FUNDAMENTALS</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {CS_FUNDAMENTALS.map((topic) => (
            <span
              key={topic}
              className="px-4 py-2 rounded-xl border border-primary/20 text-sm font-medium text-foreground/80 bg-primary/5 hover:border-primary/50 hover:text-primary transition-all duration-200 cursor-default"
            >
              {topic}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}