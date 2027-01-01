import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { educationList } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          subtitle="Strong computer science and analytical foundation."
        />

        <div className="relative border-l border-slate-800 pl-6 sm:pl-8">
          {educationList.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative mb-6 last:mb-0"
            >
              {/* Timeline dot */}
              <span className="absolute -left-[31px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-purple-400 bg-[#050816] sm:-left-[39px]">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
              </span>

              <div className="glass-card glass-card-hover rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-cyan-300 border border-cyan-500/25">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white sm:text-xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 font-semibold text-cyan-200">
                      <Award className="h-3.5 w-3.5 text-cyan-400" />
                      {edu.score}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
