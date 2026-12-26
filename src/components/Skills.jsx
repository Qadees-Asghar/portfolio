import React from 'react';
import { skillsMatrix } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="py-12 md:py-16 border-b border-dev-border" aria-labelledby="skills-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={<span id="skills-heading">Skills and tools</span>} />

        <Reveal className="rounded-2xl border border-dev-borderStrong bg-dev-surface p-4 sm:p-7 space-y-5">
          {skillsMatrix.map((group) => (
            <div key={group.category} className="grid md:grid-cols-[11rem_1fr] gap-2 md:gap-4 md:items-start">
              <h3 className="font-mono text-xs text-dev-muted md:pt-3">{group.category}</h3>
              <ul className="flex flex-wrap gap-x-2 gap-y-3">
                {group.skills.map((skill) => (
                  <li key={skill} className="keycap">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
