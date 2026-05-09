import React from 'react';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import AchievementsSection from './components/AchievementsSection';
import TerminalSection from './components/TerminalSection';
import ContactSection from './components/ContactSection';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Fixed ambient background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="blob-cyan absolute w-[600px] h-[600px] -top-40 -left-40 opacity-60" />
        <div className="blob-purple absolute w-[500px] h-[500px] top-1/3 -right-40 opacity-50" />
        <div className="blob-yellow absolute w-[400px] h-[400px] bottom-1/4 left-1/4 opacity-40" />
        <div className="grid-overlay absolute inset-0 opacity-60" />
        <div className="scanlines absolute inset-0" />
      </div>

      <Header />

      <div className="relative z-10">
        <HeroSection />
        <div className="neon-separator mx-6 md:mx-12" />
        <ProjectsSection />
        <div className="neon-separator mx-6 md:mx-12" />
        <SkillsSection />
        <div className="neon-separator mx-6 md:mx-12" />
        <AchievementsSection />
        <div className="neon-separator mx-6 md:mx-12" />
        <TerminalSection />
        <div className="neon-separator mx-6 md:mx-12" />
        <ContactSection />
      </div>

      <Footer />
    </main>
  );
}