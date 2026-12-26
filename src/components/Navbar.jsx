import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Menu, X, Download } from 'lucide-react';
import { personalData } from '../data/portfolioData';

export default function Navbar({ hidden }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        hidden ? 'pointer-events-none opacity-0 -translate-y-full' : ''
      } ${
        scrolled
          ? 'bg-dev-bg/92 backdrop-blur-md border-b border-dev-border py-3 shadow-lg'
          : 'bg-dev-bg/75 backdrop-blur-sm border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#about"
          className="flex items-center gap-3 shrink-0 group"
          aria-label="Qadees Asghar — back to top"
        >
          <img
            src="/logo.png"
            alt="QA"
            width="36"
            height="36"
            className="w-9 h-9 rounded-lg object-cover border border-dev-borderStrong"
          />
          <div className="leading-tight">
            <span className="font-semibold text-dev-text tracking-tight text-base group-hover:text-dev-accentHover transition-colors whitespace-nowrap block">
              Qadees Asghar
            </span>
          </div>
        </a>

        {/* Desktop Nav Links (lg+ prevents 768px tablet overflow) */}
        <nav
          className="hidden xl:flex items-center gap-1 bg-dev-surface px-2 py-1 rounded-lg border border-dev-border"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3.5 py-1.5 text-sm font-medium text-dev-muted hover:text-dev-text transition-colors rounded-md hover:bg-dev-elevated"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Quick Actions */}
        <div className="hidden xl:flex items-center gap-2.5 shrink-0">
          <a
            href={personalData.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dev-surface hover:bg-dev-elevated text-dev-text border border-dev-border text-xs font-semibold transition-colors"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            GitHub
          </a>
          <a
            href={personalData.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dev-surface hover:bg-dev-elevated text-dev-text border border-dev-border text-xs font-semibold transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
            LinkedIn
          </a>
          <a
            href={personalData.cvUrl}
            download={personalData.cvFileName}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-dev-accent hover:bg-dev-accentHover text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>CV</span>
          </a>

        </div>

        {/* Tablet & Mobile Controls (< 1024px) */}
        <div className="flex xl:hidden items-center gap-2">
          <a
            href={personalData.cvUrl}
            download={personalData.cvFileName}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-dev-accent hover:bg-dev-accentHover text-white text-xs font-semibold transition-colors"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>CV</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="p-2.5 text-dev-text bg-dev-surface hover:bg-dev-elevated rounded-lg border border-dev-border"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="xl:hidden bg-dev-bg/98 border-b border-dev-border px-4 pt-3 pb-5 mt-3 space-y-3 backdrop-blur-md"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-dev-text hover:text-dev-accentHover hover:bg-dev-surface rounded-lg font-medium text-sm"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-dev-border flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">

              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dev-surface hover:bg-dev-elevated text-dev-text border border-dev-border text-xs font-semibold transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dev-surface hover:bg-dev-elevated text-dev-text border border-dev-border text-xs font-semibold transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={personalData.cvUrl}
                download={personalData.cvFileName}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-dev-accent text-white text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>

          </div>
        </nav>
      )}
    </header>
  );
}
