import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Code2,
  Database,
  Server,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import profilePic from '../assets/profile.jpg';

export default function Hero({ onOpenResume }) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Subtle Ambient Background Glows */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-purple-600/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to Java Full Stack Developer (Fresher) Roles
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <p className="mt-3 flex items-center gap-2 font-display text-xl font-semibold text-cyan-300 sm:text-2xl">
            <Sparkles className="h-5 w-5 text-purple-400" />
            {personalInfo.title}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {personalInfo.tagline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-cyan-400" />
              {personalInfo.location}
            </span>
            <span className="hidden text-slate-700 sm:inline">•</span>
            <span>{personalInfo.internshipBadge}</span>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all hover:scale-[1.02] hover:brightness-110"
            >
              View My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-slate-800/80"
            >
              <Download className="h-4 w-4 text-cyan-400" />
              Download Resume
            </button>
          </div>

          {/* Social Quick Links */}
          <div className="mt-8 flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-white"
            >
              <Github className="h-4 w-4 text-cyan-400" />
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-blue-500/40 hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-blue-400" />
              LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Right Column — Profile Image Placeholder & Tech Stack Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-sm">
            {/* Outer gradient ring */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-cyan-500/40 via-blue-500/30 to-purple-600/40 blur-lg" />

            <div className="glass-card relative rounded-3xl p-6">
              {/* Profile Portrait */}
              <div className="relative mx-auto w-56 overflow-hidden rounded-2xl border border-cyan-400/30 bg-slate-900 shadow-xl shadow-cyan-500/10 sm:w-64">
                <img
                  src={profilePic}
                  alt={personalInfo.name}
                  className="aspect-square w-full object-cover object-top"
                  loading="eager"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050816]/95 via-[#050816]/60 to-transparent px-3 pb-3 pt-8 text-center">
                  <p className="text-sm font-semibold text-white">
                    {personalInfo.name}
                  </p>
                  <p className="text-[11px] font-medium text-cyan-300">
                    2026 Graduate • Java Full Stack Fresher
                  </p>
                </div>
              </div>

              {/* Stack Summary Pills */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-2.5">
                  <Server className="mx-auto h-4 w-4 text-cyan-400" />
                  <p className="mt-1 text-xs font-semibold text-white">Spring Boot</p>
                  <p className="text-[10px] text-slate-400">REST APIs</p>
                </div>
                <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-2.5">
                  <Code2 className="mx-auto h-4 w-4 text-purple-400" />
                  <p className="mt-1 text-xs font-semibold text-white">React.js</p>
                  <p className="text-[10px] text-slate-400">Modern UI</p>
                </div>
                <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-2.5">
                  <Database className="mx-auto h-4 w-4 text-blue-400" />
                  <p className="mt-1 text-xs font-semibold text-white">MySQL</p>
                  <p className="text-[10px] text-slate-400">Hibernate/JPA</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
