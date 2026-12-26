import React from 'react';
import Reveal from './Reveal';

export default function SectionHeader({ title, description }) {
  return (
    <Reveal className="mb-6 md:mb-8 max-w-2xl">
      <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{title}</h2>
      {description && <p className="mt-2.5 text-dev-muted text-base">{description}</p>}
    </Reveal>
  );
}
