'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date()?.getFullYear()?.toString());
  }, []);

  return (
    <footer className="relative z-10 border-t border-border/50 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo + copyright */}
          <div className="flex items-center gap-3">
            <AppLogo size={24} />
            <span className="font-mono text-sm text-muted-foreground">
              {year && `© ${year}`} LukeshDev
            </span>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6" aria-label="Footer navigation">
            {[
              { label: 'GitHub', href: 'https://github.com/variantbyx' },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/lukeshpoddar' },
              { label: 'LeetCode', href: 'https://leetcode.com/u/xvariant/' },
              { label: 'Privacy', href: '#' },
            ]?.map((link) => (
              <a
                key={link?.label}
                href={link?.href}
                target={link?.href?.startsWith('http') ? '_blank' : undefined}
                rel={link?.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded min-h-[44px] flex items-center"
              >
                {link?.label}
              </a>
            ))}
          </nav>

          {/* Status */}
          <div className="flex items-center gap-2">
            <span className="status-online" />
            <span className="font-mono text-xs text-muted-foreground">Open to roles</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
