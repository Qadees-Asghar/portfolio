import React from 'react';
import { MapPin } from 'lucide-react';
import { personalData } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="about" className="pt-24 md:pt-28 pb-10 md:pb-12 border-b border-dev-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-6 sm:gap-8 sm:items-center">
        <img
          src="/profile.jpg"
          alt="Portrait of Qadees Asghar, Software Engineering student at UET Lahore"
          width="176"
          height="176"
          fetchPriority="high"
          decoding="async"
          className="w-28 h-28 sm:w-44 sm:h-44 shrink-0 object-cover object-[50%_18%] rounded-2xl border border-dev-borderStrong"
        />
        <div className="min-w-0">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Qadees Asghar</h1>
          <p className="mt-1.5 font-mono text-sm text-dev-accentHover">
            Software Engineering Student | Full-Stack Developer | Startup Founder
          </p>
          <p className="mt-3 text-dev-muted leading-relaxed max-w-2xl">
            I build software that solves real-world problems.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-dev-muted">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            {personalData.location}
          </p>
        </div>
      </div>
    </section>
  );
}
