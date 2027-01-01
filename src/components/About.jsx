import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, MapPin, Target, UserCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { personalInfo } from '../data/portfolioData';

const quickFacts = [
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'B.E. CSE (2026)',
    sub: 'CGPA: 7.72 • VTU',
    color: 'text-cyan-400',
  },
  {
    icon: Briefcase,
    label: 'Internship',
    value: '6 Months',
    sub: 'JSpiders (Jan–Jul 2026)',
    color: 'text-purple-400',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Bengaluru',
    sub: 'Karnataka, India',
    color: 'text-blue-400',
  },
  {
    icon: UserCheck,
    label: 'Role Target',
    value: 'Fresher • Full Stack',
    sub: 'Java, Spring Boot & React',
    color: 'text-emerald-400',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Reliable Full-Stack Software"
          subtitle="Combining a strong Computer Science foundation with hands-on Java Full Stack training."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Summary & Career Objective */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="text-xl font-bold text-white">Professional Summary</h3>
            <p className="mt-4 leading-relaxed text-slate-300">
              {personalInfo.summary}
            </p>

            <div className="mt-6 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
                <Target className="h-4 w-4" />
                Career Objective
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {personalInfo.careerObjective}
              </p>
            </div>
          </motion.div>

          {/* Quick Facts Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5"
          >
            {quickFacts.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.label}
                  className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                      {fact.label}
                    </span>
                    <Icon className={`h-5 w-5 ${fact.color}`} />
                  </div>
                  <div className="mt-4">
                    <p className="font-display text-lg font-bold text-white">
                      {fact.value}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">{fact.sub}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
