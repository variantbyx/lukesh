'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CodeBracketIcon,
  ArrowTopRightOnSquareIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ShieldCheckIcon,
  CpuChipIcon,
  CircleStackIcon,
  HomeModernIcon,
  PhotoIcon,
} from '@heroicons/react/24/outline';

interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  tags: string[];
  icon: React.ReactNode;
  accentColor: string;
  borderColor: string;
  github?: string;
  demo?: string;
  highlights: string[];
  challenge: string;
  outcome: string;
}

const PROJECTS: Project[] = [
  {
    id: 'walmartguard',
    name: 'WalmartGuard',
    tagline: 'Real-time fraud detection — 99.25% AUC-ROC, <100ms scoring',
    description:
      'Production fraud detection platform with real-time transaction scoring, dual-database architecture, and AI-generated analyst reports.',
    stack: [
      'FastAPI',
      'XGBoost',
      'SHAP',
      'GPT-4o-mini',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'React',
      'TypeScript',
      'Docker',
      'WebSocket',
    ],
    tags: ['AI', 'Full Stack', 'Fraud Detection', 'Real-time'],
    icon: <ShieldCheckIcon className="w-6 h-6" />,
    accentColor: 'text-primary',
    borderColor: 'border-primary/30',
    github: 'https://github.com/variantbyx/WallmartML',
    highlights: [
      'XGBoost model with 99.25% AUC-ROC and <100ms inference via FastAPI async',
      'SHAP + GPT-4o-mini pipeline auto-generates plain-English fraud analyst reports',
      'Automated retraining with 3 triggers: feature drift, FPR spike, label accumulation',
      'JWT RBAC with analyst/admin roles + WebSocket live alert broadcasting',
    ],
    challenge:
      'Building a production fraud system that is both explainable and real-time — traditional black-box models fail analysts who need to act on alerts.',
    outcome:
      'Containerized via Docker Compose (5 services), deployed on Railway + Vercel, 18+ pytest integration tests covering auth, rate limiting, and end-to-end scoring.',
  },
  {
    id: 'customvcs',
    name: 'Custom VCS',
    tagline: 'Git-inspired version control with 5-algorithm plagiarism engine',
    description:
      'A Git-inspired version control system supporting init, commit, push, pull, revert with cross-repository plagiarism detection.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB Atlas', 'AWS S3', 'JWT', 'Vercel'],
    tags: ['Full Stack', 'Systems', 'DevTools'],
    icon: <CodeBracketIcon className="w-6 h-6" />,
    accentColor: 'text-accent',
    borderColor: 'border-accent/30',
    github: 'https://github.com/variantbyx/versionControl',
    demo: 'https://frontend-main-dun.vercel.app/',
    highlights: [
      'Supports init, commit, push, pull, revert across 100+ repositories',
      'MongoDB Atlas metadata + AWS S3 binary blob storage behind JWT REST API',
      '5-algorithm plagiarism engine: Jaccard, SHA-1, cosine vectors, AST bigrams, commit hash',
      'Unified 0–100 risk score per code diff across cross-repository comparison',
    ],
    challenge:
      'Designing a plagiarism detection engine that catches semantic similarity, not just copy-paste — required combining 5 independent algorithms into one unified score.',
    outcome:
      'Resolved 4 production failures including Mongoose schema bugs, serverless cold-start races, and SPA routing conflicts. Live on Vercel.',
  },
  {
    id: 'aichat',
    name: 'AI Chat Application',
    tagline: 'Context-aware conversational AI with multi-model support',
    description:
      'Full-stack AI chat application with real-time streaming, conversation history, and multi-model LLM integration.',
    stack: ['React', 'Node.js', 'OpenAI API', 'WebSocket', 'MongoDB', 'Tailwind CSS'],
    tags: ['AI', 'Full Stack', 'LLM'],
    icon: <CpuChipIcon className="w-6 h-6" />,
    accentColor: 'text-secondary',
    borderColor: 'border-secondary/30',
    github: 'https://github.com/variantbyx/ai-chat-app',
    demo: 'https://my-ai-chat-app-01ct.onrender.com',
    highlights: [
      'Real-time streaming responses via WebSocket with token-by-token rendering',
      'Persistent conversation history with MongoDB and session management',
      'Multi-model routing: GPT-4, Claude, and open-source model support',
    ],
    challenge:
      'Implementing seamless streaming with proper backpressure handling and token budgeting across different model APIs.',
    outcome:
      'Deployed production-ready chat with <200ms first-token latency and full conversation context management.',
  },
  {
    id: 'shlengine',
    name: 'SHL Recommendation Engine',
    tagline: 'NLP-powered assessment matching with semantic similarity',
    description:
      'Intelligent recommendation system for SHL assessments using TF-IDF, SentenceTransformers, and KMeans clustering.',
    stack: [
      'Python',
      'FastAPI',
      'SentenceTransformers',
      'TF-IDF',
      'Cosine Similarity',
      'KMeans',
      'Scikit-learn',
      'React',
    ],
    tags: ['AI', 'ML', 'Recommendation', 'NLP'],
    icon: <CircleStackIcon className="w-6 h-6" />,
    accentColor: 'text-primary',
    borderColor: 'border-primary/30',
    github: 'https://github.com/variantbyx/SHL',
    demo: 'https://shl-recommender-engine.onrender.com',
    highlights: [
      'Hybrid retrieval: TF-IDF sparse + SentenceTransformer dense embeddings',
      'KMeans clustering for assessment grouping and cold-start handling',
      'Cosine similarity ranking with configurable top-K results',
    ],
    challenge:
      'Balancing keyword precision (TF-IDF) with semantic understanding (transformers) for mixed query types.',
    outcome: 'Achieved 40% improvement in recommendation relevance over baseline keyword search.',
  },
  {
    id: 'tradingapp',
    name: 'Trading Web App',
    tagline: 'Zerodha-inspired full-stack trading platform with live data',
    description:
      'Full-featured stock trading platform with real-time market data, portfolio management, order execution simulation, and charting.',
    stack: ['React', 'Node.js', 'Express', 'WebSocket', 'PostgreSQL', 'Recharts', 'Tailwind CSS'],
    tags: ['Full Stack', 'Trading', 'Real-time', 'Finance'],
    icon: <ArrowTopRightOnSquareIcon className="w-6 h-6" />,
    accentColor: 'text-accent',
    borderColor: 'border-accent/30',
    github: 'https://github.com/variantbyx/zerodha',
    demo: 'https://frontend-9fzw08fiv-lukesh-poddars-projects.vercel.app/products',
    highlights: [
      'Real-time price feeds via WebSocket with sub-second UI updates',
      'Order book simulation with limit/market orders and P&L tracking',
      'Interactive candlestick charts with technical indicators via Recharts',
    ],
    challenge:
      'Handling high-frequency price updates efficiently without causing UI jank — solved with virtualized rendering and debounced state updates.',
    outcome:
      'Smooth trading dashboard handling 100+ concurrent symbol feeds with <50ms UI latency.',
  },
  {
    id: 'hotelbooking',
    name: 'Hotels & Villas Booking',
    tagline: 'Airbnb-scale booking platform with smart search and payments',
    description:
      'Full-stack property booking platform with geolocation search, availability calendar, booking management, and review system.',
    stack: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'PostgreSQL',
      'AWS S3',
      'Mapbox',
      'Tailwind CSS',
    ],
    tags: ['Full Stack', 'Booking', 'Geolocation'],
    icon: <HomeModernIcon className="w-6 h-6" />,
    accentColor: 'text-secondary',
    borderColor: 'border-secondary/30',
    github: 'https://github.com/variantbyx',
    highlights: [
      'Geolocation-based property search with Mapbox integration',
      'Real-time availability calendar with conflict detection',
      'Image upload pipeline via AWS S3 with CDN optimization',
    ],
    challenge:
      'Implementing a conflict-free booking system with optimistic UI updates and database-level locking for concurrent reservations.',
    outcome:
      'End-to-end booking flow from search to confirmation with 99.9% booking accuracy in testing.',
  },
  {
    id: 'tourismplatform',
    name: 'AI Thumbnail Generator',
    tagline: 'Generative AI tool for YouTube thumbnail creation at scale',
    description:
      'AI-powered thumbnail generation platform using diffusion models with style transfer, text overlay, and batch processing.',
    stack: ['Python', 'FastAPI', 'Stable Diffusion', 'PIL', 'React', 'Celery', 'Redis', 'AWS S3'],
    tags: ['AI', 'Generative AI', 'Full Stack', 'Media'],
    icon: <PhotoIcon className="w-6 h-6" />,
    accentColor: 'text-primary',
    borderColor: 'border-primary/30',
    github: 'https://github.com/variantbyx',
    highlights: [
      'Stable Diffusion pipeline with ControlNet for consistent style transfer',
      'Async batch processing via Celery + Redis for high-throughput generation',
      'Custom prompt engineering system with template library',
    ],
    challenge:
      'Balancing generation quality vs. speed — implemented progressive rendering to show partial results while full generation completes.',
    outcome:
      'Average thumbnail generation in 8–12 seconds with 94% user satisfaction in beta testing.',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function ProjectCard({
  project,
  isExpanded,
  onToggle,
}: {
  project: Project;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      variants={cardVariants}
      className={`glass-card rounded-2xl border ${project.borderColor} card-hover relative overflow-hidden group`}
    >
      {/* Top accent line */}
      <div
        className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${project.accentColor.replace('text-', 'via-')} to-transparent opacity-60`}
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`p-2.5 rounded-xl bg-card border ${project.borderColor} ${project.accentColor}`}
            >
              {project.icon}
            </div>
            <div>
              <h3 className="font-sans font-bold text-foreground text-base leading-tight">
                {project.name}
              </h3>
              <div className="flex flex-wrap gap-1 mt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`font-mono text-[10px] px-2 py-0.5 rounded border ${project.borderColor} ${project.accentColor} bg-card/50`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={`GitHub for ${project.name}`}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-primary min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={`Live demo for ${project.name}`}
              >
                <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Tagline */}
        <p
          className={`font-mono text-xs font-semibold ${project.accentColor} mb-2 leading-relaxed`}
        >
          {project.tagline}
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>

        {/* Stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="font-mono text-[10px] px-2 py-1 rounded bg-muted text-muted-foreground border border-border/50"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 6 && (
            <span className="font-mono text-[10px] px-2 py-1 rounded bg-muted text-muted-foreground border border-border/50">
              +{project.stack.length - 6} more
            </span>
          )}
        </div>

        {/* Expand toggle */}
        <button
          onClick={onToggle}
          className={`flex items-center gap-2 font-mono text-xs font-semibold ${project.accentColor} hover:opacity-80 transition-opacity min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg px-1`}
          aria-expanded={isExpanded}
          aria-label={
            isExpanded ? `Collapse ${project.name} details` : `Expand ${project.name} details`
          }
        >
          {isExpanded ? (
            <>
              <ChevronUpIcon className="w-3.5 h-3.5" />
              COLLAPSE DETAILS
            </>
          ) : (
            <>
              <ChevronDownIcon className="w-3.5 h-3.5" />
              VIEW MISSION DETAILS
            </>
          )}
        </button>

        {/* Expanded details */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="overflow-hidden"
            >
              <div className={`mt-4 pt-4 border-t ${project.borderColor}/30 space-y-4`}>
                {/* Highlights */}
                <div>
                  <p className="font-mono text-[10px] text-muted-foreground tracking-widest mb-2">
                    KEY IMPLEMENTATIONS
                  </p>
                  <ul className="space-y-1.5">
                    {project.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed"
                      >
                        <span className={`${project.accentColor} mt-0.5 shrink-0`}>▸</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Challenge */}
                <div className="p-3 rounded-xl bg-muted/40 border border-border/40">
                  <p className="font-mono text-[10px] text-muted-foreground tracking-widest mb-1">
                    CHALLENGE
                  </p>
                  <p className="text-xs text-foreground/80 leading-relaxed">{project.challenge}</p>
                </div>
                {/* Outcome */}
                <div className={`p-3 rounded-xl bg-card border ${project.borderColor}/20`}>
                  <p className="font-mono text-[10px] text-muted-foreground tracking-widest mb-1">
                    OUTCOME
                  </p>
                  <p className={`text-xs ${project.accentColor} font-semibold leading-relaxed`}>
                    {project.outcome}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // Bento layout: [WalmartGuard cs-2, CustomVCS cs-1] | [AIChat, SHLEngine, TradingApp] | [HotelBooking cs-2, TourismPlatform cs-1]
  const row1 = PROJECTS.slice(0, 2);
  const row2 = PROJECTS.slice(2, 5);
  const row3 = PROJECTS.slice(5, 7);

  return (
    <section id="projects" className="py-20 px-6 max-w-7xl mx-auto">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <p className="font-mono text-xs text-primary tracking-widest mb-3">[ MISSION FILES ]</p>
        <h2
          className="font-sans font-extrabold leading-none tracking-tighter mb-4"
          style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}
        >
          FEATURED <span className="gradient-text-cyan">SYSTEMS</span>
        </h2>
        <p className="text-muted-foreground text-base max-w-xl leading-relaxed">
          Production-grade projects spanning fraud detection, AI/ML pipelines, full-stack platforms,
          and developer tooling.
        </p>
      </motion.div>

      {/* Bento grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="space-y-4"
      >
        {/* Row 1: WalmartGuard (col-span-2) + CustomVCS (col-span-1) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* WalmartGuard — col-span-2 */}
          <div className="md:col-span-2">
            <ProjectCard
              project={row1[0]}
              isExpanded={expandedId === row1[0].id}
              onToggle={() => handleToggle(row1[0].id)}
            />
          </div>
          {/* CustomVCS — col-span-1 */}
          <div className="md:col-span-1">
            <ProjectCard
              project={row1[1]}
              isExpanded={expandedId === row1[1].id}
              onToggle={() => handleToggle(row1[1].id)}
            />
          </div>
        </div>

        {/* Row 2: AIChat + SHLEngine + TradingApp — 3 equal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {row2.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isExpanded={expandedId === project.id}
              onToggle={() => handleToggle(project.id)}
            />
          ))}
        </div>

        {/* Row 3: HotelBooking (col-span-2) + TourismPlatform (col-span-1) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* HotelBooking — col-span-2 */}
          <div className="md:col-span-2">
            <ProjectCard
              project={row3[0]}
              isExpanded={expandedId === row3[0].id}
              onToggle={() => handleToggle(row3[0].id)}
            />
          </div>
          {/* AI Thumbnail — col-span-1 */}
          <div className="md:col-span-1">
            <ProjectCard
              project={row3[1]}
              isExpanded={expandedId === row3[1].id}
              onToggle={() => handleToggle(row3[1].id)}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
