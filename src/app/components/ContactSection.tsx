'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  EnvelopeIcon,
  ArrowDownTrayIcon,
  ArrowTopRightOnSquareIcon,
} from '@heroicons/react/24/outline';

interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: React.ReactNode;
  color: string;
  borderColor: string;
  external?: boolean;
}

const CONTACT_LINKS: ContactLink[] = [
  {
    label: 'EMAIL',
    value: 'lukeshpoddar.dev@gmail.com',
    href: 'mailto:lukeshpoddar.dev@gmail.com',
    icon: <EnvelopeIcon className="w-5 h-5" />,
    color: 'text-primary',
    borderColor: 'border-primary/30',
  },
  {
    label: 'GITHUB',
    value: 'github.com/variantbyx',
    href: 'https://github.com/variantbyx',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
    color: 'text-accent',
    borderColor: 'border-accent/30',
    external: true,
  },
  {
    label: 'LINKEDIN',
    value: 'linkedin.com/in/lukeshpoddar',
    href: 'https://linkedin.com/in/lukeshpoddar',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: 'text-secondary',
    borderColor: 'border-secondary/30',
    external: true,
  },
  {
    label: 'LEETCODE',
    value: 'leetcode.com/u/xvariant',
    href: 'https://leetcode.com/u/xvariant/',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
    color: 'text-accent',
    borderColor: 'border-accent/30',
    external: true,
  },
  {
    label: 'CODEFORCES',
    value: 'codeforces.com/profile/xvariant',
    href: 'https://codeforces.com/profile/xvariant',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
    color: 'text-primary',
    borderColor: 'border-primary/30',
    external: true,
  },
  {
    label: 'CODECHEF',
    value: 'codechef.com/users/lukeshpoddar',
    href: 'https://www.codechef.com/users/lukeshpoddar/',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
    color: 'text-secondary',
    borderColor: 'border-secondary/30',
    external: true,
  },
  {
    label: 'GEEKSFORGEEKS',
    value: 'geeksforgeeks.org/user/lukeshpoddar',
    href: 'https://www.geeksforgeeks.org/user/lukeshpoddar?utm=codolio',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
    color: 'text-accent',
    borderColor: 'border-accent/30',
    external: true,
  },
  {
    label: 'HACKERRANK',
    value: 'hackerrank.com/alltechfactzzz',
    href: 'https://www.hackerrank.com/profile/alltechfactzzz?utm=codolio',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
    color: 'text-primary',
    borderColor: 'border-primary/30',
    external: true,
  },
  {
    label: 'CODOLIO',
    value: 'codolio.com/profile/xvariant',
    href: 'https://codolio.com/profile/xvariant',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
    color: 'text-secondary',
    borderColor: 'border-secondary/30',
    external: true,
  },
  {
    label: 'CODESTUDIO',
    value: 'naukri.com/code360',
    href: 'https://www.naukri.com/code360/profile/b502aeab-0210-4fd9-a512-c8f8a6411a5e?utm=codolio',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
    color: 'text-accent',
    borderColor: 'border-accent/30',
    external: true,
  },
];

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit — backend integration point
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <p className="font-mono text-xs text-secondary tracking-widest mb-3">[ TRANSMISSION ]</p>
        <h2
          className="font-sans font-extrabold leading-none tracking-tighter mb-4"
          style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}
        >
          OPEN <span className="gradient-text-cyan">CHANNEL</span>
        </h2>
        <p className="text-muted-foreground text-base max-w-xl leading-relaxed">
          Currently open to internships and full-time engineering roles. Let&apos;s build something
          great.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Contact cards + resume */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="space-y-4 flex flex-col justify-between"
        >
          {/* Status card */}
          <div className="glass-card rounded-2xl border border-primary/20 p-6 hud-corners">
            <div className="flex items-center gap-3 mb-4">
              <span className="status-online" />
              <span className="font-mono text-sm font-bold text-primary tracking-widest">
                SIGNAL ACTIVE
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Available for internships, full-time SWE roles, and interesting projects. Response
              within 24 hours.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'STATUS', value: 'Open to Offers', color: 'text-primary' },
                { label: 'RESPONSE', value: '&lt; 24 hours', color: 'text-accent' },
                { label: 'PREFERRED', value: 'SWE / AI / Full-Stack', color: 'text-secondary' },
                { label: 'TIMEZONE', value: 'IST (UTC+5:30)', color: 'text-primary' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-3 rounded-xl bg-muted/30 border border-border/40"
                >
                  <p className="font-mono text-[9px] text-muted-foreground tracking-widest mb-1">
                    {item.label}
                  </p>
                  <p
                    className={`font-mono text-xs font-semibold ${item.color}`}
                    dangerouslySetInnerHTML={{ __html: item.value }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Contact links */}
          <div className="space-y-3">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className={`flex items-center gap-4 p-4 glass-card rounded-xl border ${link.borderColor} card-hover group min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
              >
                <div className={`${link.color} group-hover:scale-110 transition-transform`}>
                  {link.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-mono text-[10px] ${link.color} tracking-widest mb-0.5`}>
                    {link.label}
                  </p>
                  <p className="text-sm text-foreground/80 font-medium truncate">{link.value}</p>
                </div>
                <ArrowTopRightOnSquareIcon
                  className={`w-4 h-4 ${link.color} opacity-0 group-hover:opacity-100 transition-opacity shrink-0`}
                />
              </a>
            ))}
          </div>

          {/* Resume download */}
          <a
            href="/assets/Lukesh_Poddar.pdf"
            download="Lukesh_Poddar.pdf"
            className="flex items-center justify-center gap-3 px-6 py-4 bg-primary text-primary-foreground font-mono font-bold text-sm rounded-xl hover:bg-primary/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,255,0.4)] border border-primary/50 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="Download Resume"
          >
            <ArrowDownTrayIcon className="w-5 h-5" />
            DOWNLOAD RESUME
          </a>
        </motion.div>

        {/* Right: Contact form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="glass-card rounded-2xl border border-secondary/20 p-6 h-full">
            <div className="flex items-center gap-2 mb-6">
              <div
                className="w-2 h-2 rounded-full bg-secondary"
                style={{ boxShadow: '0 0 8px rgba(168,85,247,0.8)' }}
              />
              <h3 className="font-mono text-xs font-bold text-secondary tracking-widest">
                SEND TRANSMISSION
              </h3>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 gap-4">
                <div className="text-4xl">✓</div>
                <p className="font-mono text-primary font-bold text-lg">TRANSMISSION SENT</p>
                <p className="text-muted-foreground text-sm text-center">
                  Message received. I&apos;ll respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2"
                  >
                    IDENTIFIER (NAME)
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-muted/40 border border-border/60 text-foreground font-mono text-sm placeholder-muted-foreground focus:outline-none focus:border-secondary/60 focus:ring-1 focus:ring-secondary/40 transition-all min-h-[44px]"
                    placeholder="Your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2"
                  >
                    SIGNAL ORIGIN (EMAIL)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-muted/40 border border-border/60 text-foreground font-mono text-sm placeholder-muted-foreground focus:outline-none focus:border-secondary/60 focus:ring-1 focus:ring-secondary/40 transition-all min-h-[44px]"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2"
                  >
                    MESSAGE PAYLOAD
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-muted/40 border border-border/60 text-foreground font-mono text-sm placeholder-muted-foreground focus:outline-none focus:border-secondary/60 focus:ring-1 focus:ring-secondary/40 transition-all resize-none"
                    placeholder="Tell me about the opportunity..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-secondary text-white font-mono font-bold text-sm rounded-xl hover:bg-secondary/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] border border-secondary/50 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  TRANSMIT MESSAGE →
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
