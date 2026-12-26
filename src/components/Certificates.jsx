import React from 'react';
import { certificatesData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

export default function Certificates() {
  return (
    <section id="certificates" className="py-12 md:py-16 border-b border-dev-border" aria-labelledby="certificates-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={<span id="certificates-heading">Certificates</span>} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certificatesData.map((cert, idx) => (
            <Reveal key={cert.title} delay={idx * 50} className="flex">
              <a
                href={cert.image}
                target="_blank"
                rel="noreferrer"
                className="dev-card dev-card-interactive group w-full rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-dev-bg p-3 border-b border-dev-border">
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    width={cert.width}
                    height={cert.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="text-sm font-bold text-white">{cert.title}</h3>
                  <p className="mt-1 text-xs text-dev-muted">{cert.issuer}</p>
                  <p className="mt-1 font-mono text-xs text-dev-accentHover">{cert.date}</p>
                  <span className="sr-only">Opens the full certificate in a new tab</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
