import React from 'react';
import { skillsMatrix } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="py-12 md:py-16 border-b border-dev-border" aria-labelledby="skills-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={<span id="skills-heading">Skills and tools</span>} />

        <Reveal className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px rounded-xl overflow-hidden border border-dev-border bg-dev-border">
          {skillsMatrix.map((group) => (
            <div key={group.category} className="bg-dev-surface p-5">
              <h3 className="font-mono text-xs text-dev-accentHover">{group.category}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <li key={skill} className="rounded-md border border-dev-border bg-dev-bg px-2 py-1 text-xs text-dev-text">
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
