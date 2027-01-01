import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Internship Experience"
          title="Hands-On Industry Training"
          subtitle="Practical full-stack engineering experience building Java backend services and database-driven applications."
        />

        <div className="relative border-l border-slate-800 pl-6 sm:pl-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative mb-8 last:mb-0"
            >
              {/* Timeline dot */}
              <span className="absolute -left-[31px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#050816] sm:-left-[39px]">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              </span>

              <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
                      <Briefcase className="h-3.5 w-3.5" />
                      {exp.type}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-cyan-300">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs text-slate-400 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 font-medium text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-purple-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-1 font-mono text-xs text-cyan-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
