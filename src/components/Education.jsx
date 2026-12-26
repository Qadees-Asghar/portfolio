import React from 'react';
import { educationData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

export default function Education() {
  return (
    <section id="education" className="py-12 md:py-16 border-b border-dev-border bg-[#0e1117]" aria-labelledby="education-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={<span id="education-heading">Education</span>} />

        <Reveal className="dev-card rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row gap-4 sm:items-center">
          <img
            src="/uet-logo.png"
            alt="UET Lahore logo"
            width="72"
            height="72"
            loading="lazy"
            className="w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0 object-contain"
          />
          <div className="flex-1">
            <h3 className="text-lg font-bold text-white">{educationData.university}</h3>
            <p className="mt-1 text-sm text-dev-muted">{educationData.degree}</p>
          </div>
          <p className="font-mono text-xs text-dev-accentHover">{educationData.years}</p>
        </Reveal>
      </div>
    </section>
  );
}
