import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { projectsData } from '../data/portfolioData';
import { Github, Cpu, Globe, Monitor, Terminal, Layout, MessageSquare, X, CheckCircle2, Layers } from 'lucide-react';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

export default function Projects({ selectedProject, setSelectedProject }) {
  const modalRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const openProjectModal = (project) => {
    lastFocusedRef.current = document.activeElement;
    setSelectedProject(project);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus?.();
    });
  };

  // Focus trap + Escape + background scroll lock while modal is open
  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const modalEl = modalRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

    const focusTimer = requestAnimationFrame(() => {
      const firstFocusable = modalEl?.querySelector(focusableSelector);
      firstFocusable?.focus();
    });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeProjectModal();
        return;
      }

      if (e.key === 'Tab' && modalEl) {
        const focusables = Array.from(modalEl.querySelectorAll(focusableSelector));
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const getProjectIcon = (iconName) => {
    switch (iconName) {
      case 'Globe':
        return <Globe className="w-4 h-4 text-dev-accentHover" aria-hidden="true" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-dev-green" aria-hidden="true" />;
      case 'Monitor':
        return <Monitor className="w-4 h-4 text-dev-accentHover" aria-hidden="true" />;
      case 'Terminal':
        return <Terminal className="w-4 h-4 text-dev-green" aria-hidden="true" />;
      case 'MessageSquare':
        return <MessageSquare className="w-4 h-4 text-dev-muted" aria-hidden="true" />;
      default:
        return <Layout className="w-4 h-4 text-dev-accentHover" aria-hidden="true" />;
    }
  };

  return (
    <section id="projects" className="py-12 md:py-16 border-b border-dev-border" aria-labelledby="projects-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={<span id="projects-heading">Projects</span>} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {projectsData.map((project, idx) => (
            <Reveal key={project.id} delay={(idx % 3) * 50} className="flex">
              <article className="dev-card dev-card-interactive group rounded-xl overflow-hidden flex flex-col w-full">
                <button
                  type="button"
                  onClick={() => openProjectModal(project)}
                  aria-label={`Details of ${project.title}`}
                  className="block overflow-hidden border-b border-dev-border"
                >
                  <img
                    src={project.image}
                    alt={`Preview of ${project.title}`}
                    width="960"
                    height="480"
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[2/1] object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-110"
                  />
                </button>
                <div className="p-3.5 flex flex-col flex-1">
                  <p className="font-mono text-xs text-dev-muted truncate">
                    {project.github.split('/').pop()}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-white">{project.title}</h3>
                  <p className="mt-1.5 text-xs text-dev-muted leading-relaxed line-clamp-3">{project.summary}</p>
                  <ul className="mt-2.5 mb-3 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((item) => (
                      <li key={item} className="rounded border border-dev-border px-1.5 py-0.5 font-mono text-xs text-dev-text">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-1 border-t border-dev-border flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      className="py-2 text-sm font-semibold text-dev-accentHover hover:underline"
                    >
                      Details
                    </button>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} code on GitHub (opens in a new tab)`}
                      className="inline-flex items-center gap-2 py-2 text-sm text-dev-muted hover:text-white"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      Code
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="https://github.com/Qadees-Asghar?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-dev-borderStrong text-sm font-semibold text-dev-text hover:bg-dev-elevated hover:border-dev-accent transition-colors"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            All repositories
          </a>
        </div>
      </div>

      {/* Accessible Project Details Modal */}
      {selectedProject &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={closeProjectModal}
          >
            <div
              ref={modalRef}
              className="bg-dev-surface border border-dev-borderStrong rounded-2xl max-w-2xl w-full max-h-[90vh] shadow-2xl relative flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeProjectModal}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-dev-elevated text-dev-muted hover:text-white border border-dev-border"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-3 pr-10">
                  <div className="p-2.5 rounded-lg bg-[#0d1117] border border-dev-border">
                    {getProjectIcon(selectedProject.icon)}
                  </div>
                  <div>
                    <span className="text-xs font-mono text-dev-accentHover">
                      {selectedProject.category}
                    </span>
                    <h3 id="project-modal-title" className="text-2xl font-bold text-white">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                <img
                  src={selectedProject.image}
                  alt={`Preview of ${selectedProject.title}`}
                  width="960"
                  height="480"
                  className="w-full rounded-lg border border-dev-border"
                />
                <p className="text-dev-text text-sm sm:text-base leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="bg-[#0d1117] rounded-xl p-5 border border-dev-border space-y-3">
                  <h4 className="text-xs font-mono font-semibold text-dev-accentHover flex items-center gap-2">
                    <Layers className="w-4 h-4" aria-hidden="true" />
                    <span>Highlights</span>
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-dev-muted">
                        <CheckCircle2 className="w-4 h-4 text-dev-green shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono text-dev-muted mb-2.5">
                    Built with
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-md text-xs font-mono bg-[#0d1117] text-dev-text border border-dev-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-dev-border flex flex-wrap items-center justify-between gap-3">
                  {selectedProject.github ? (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${selectedProject.title} repository on GitHub (opens in a new tab)`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-dev-accent hover:bg-dev-accentHover text-white font-semibold text-xs sm:text-sm transition-colors"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>View code on GitHub</span>
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-dev-muted">
                      Repository unavailable (private build)
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={closeProjectModal}
                    className="px-4 py-2.5 rounded-lg bg-dev-elevated border border-dev-border text-xs font-mono text-dev-muted hover:text-white"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
