import { motion } from 'framer-motion';
import { Trophy, Medal, BadgeCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { achievements, certifications } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications & Achievements"
          title="Credentials & Extracurricular Honors"
          subtitle="Verified industry training certifications alongside district-level sports achievements."
        />

        {/* Certifications */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass-card glass-card-hover flex items-center gap-4 rounded-2xl p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                <BadgeCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium tracking-wider text-cyan-300 uppercase">
                  Certification
                </p>
                <h3 className="mt-0.5 text-base font-bold text-white">{cert.title}</h3>
                <p className="text-xs text-slate-400">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sports Achievements */}
        <div className="grid gap-6 md:grid-cols-2">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card glass-card-hover rounded-2xl p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-gradient-to-br from-amber-500/20 to-purple-500/20 text-amber-300">
                    {idx === 0 ? (
                      <Trophy className="h-6 w-6" />
                    ) : (
                      <Medal className="h-6 w-6" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <span className="mt-1 inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
                      {item.award}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
