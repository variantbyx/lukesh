'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Stats', href: '#achievements' },
  { label: 'Terminal', href: '#terminal' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      const close = () => setMobileOpen(false);
      window.addEventListener('scroll', close, { once: true });
      return () => window.removeEventListener('scroll', close);
    }
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setActiveSection(href);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? 'py-3 glass-card border-b border-primary/10'
            : 'py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
            aria-label="Back to top"
          >
            <AppLogo size={32} />
            <span className="font-mono text-base font-bold tracking-widest text-foreground group-hover:text-primary transition-colors">
              LUKESH<span className="text-primary">DEV</span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative px-4 py-2 text-sm font-medium font-mono tracking-wider transition-all duration-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  activeSection === link.href
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {activeSection === link.href && (
                  <span className="absolute inset-0 bg-primary/10 rounded-lg border border-primary/20" />
                )}
                <span className="relative">{link.label}</span>
              </button>
            ))}
            <a
              href="#contact"
              className="ml-4 px-5 py-2 text-sm font-mono font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-200 border border-primary/50 hover:shadow-[0_0_20px_rgba(0,255,255,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
            >
              HIRE ME
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[99] md:hidden">
          <div
            className="absolute inset-0 bg-background/95 backdrop-blur-xl"
            onClick={() => setMobileOpen(false)}
          />
          <nav
            className="absolute top-20 left-6 right-6 glass-card rounded-2xl p-6 border border-primary/20"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left px-4 py-4 text-base font-mono font-medium text-muted-foreground hover:text-primary border-b border-border/50 last:border-b-0 transition-colors min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
              >
                <span className="text-primary mr-2">{'>'}</span>
                {link.label}
              </button>
            ))}
            <a
              href="#contact"
              className="mt-4 block text-center px-5 py-3 text-sm font-mono font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all min-h-[44px]"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
            >
              HIRE ME
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
