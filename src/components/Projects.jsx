import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  ExternalLink,
  FolderGit2,
  CheckCircle2,
  X,
  Layers,
  Info,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { projects } from '../data/portfolioData';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Full-Stack Applications Built During Training & Academics"
          subtitle="Hands-on Java & React projects secured with JWT, backed by MySQL/PostgreSQL, and tested with JUnit 5."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="glass-card glass-card-hover group flex flex-col justify-between overflow-hidden rounded-2xl"
            >
              <div>
                {/* Card Top Banner */}
                <div
                  className={`flex items-center justify-between border-b border-slate-800/80 bg-gradient-to-r ${project.gradient} px-6 py-4`}
                >
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-cyan-200">
                    <FolderGit2 className="h-4 w-4 text-cyan-400" />
                    {project.category}
                  </span>
                  <span className="rounded-full border border-slate-700/80 bg-slate-900/70 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                    0{idx + 1}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-400"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Badges */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-700/70 bg-slate-900/75 px-2.5 py-1 font-mono text-[11px] text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 bg-slate-950/40 px-6 py-4">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5 text-cyan-400" />
                    GitHub
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5 text-cyan-400" />
                    GitHub
                  </button>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-cyan-500/15 transition-all hover:brightness-110"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Demo / Architecture Preview Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-preview-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                  <Layers className="h-3.5 w-3.5" />
                  {selectedProject.category}
                </span>
                <h3
                  id="project-preview-title"
                  className="mt-1 text-xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3.5 text-xs text-amber-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>
                Hosted live deployment URL is not configured yet. You can review the full
                architecture summary below or explore the complete source code on GitHub.
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {selectedProject.description}
            </p>

            <div className="mt-5">
              <h4 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                Key Implemented Features
              </h4>
              <ul className="mt-2.5 space-y-2">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-slate-300 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <h4 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                Tech Stack
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white"
              >
                Close
              </button>
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white hover:brightness-110"
                >
                  <Github className="h-3.5 w-3.5" />
                  Open Repository on GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
