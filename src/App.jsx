import React, { useState, Suspense, lazy } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Cursor from './components/Cursor';

const Projects = lazy(() => import('./components/Projects'));
const Education = lazy(() => import('./components/Education'));
const Certificates = lazy(() => import('./components/Certificates'));
const Skills = lazy(() => import('./components/Skills'));
const Contact = lazy(() => import('./components/Contact'));

function SectionFallback() {
  return (
    <div className="py-20 flex items-center justify-center" aria-hidden="true">
      <div className="w-5 h-5 rounded-full border-2 border-dev-borderStrong border-t-dev-accent animate-spin" />
    </div>
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen bg-dev-bg text-dev-text font-sans relative overflow-x-hidden">
      <Navbar hidden={!!selectedProject} />

      <main id="main-content" className="relative z-10">
        <Hero />

        <Suspense fallback={<SectionFallback />}>
          <Projects selectedProject={selectedProject} setSelectedProject={setSelectedProject} />
          <Education />
          <Certificates />
          <Skills />
          <Contact />
        </Suspense>
      </main>

      <Cursor />
      <Analytics />
      <SpeedInsights />
    </div>
  );
}
