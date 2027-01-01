import { X, Printer, FileDown } from 'lucide-react';
import {
  personalInfo,
  skillCategories,
  projects,
  experiences,
  educationList,
  certifications,
  achievements,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handleDownloadText = () => {
    const lines = [
      `${personalInfo.name.toUpperCase()}`,
      `${personalInfo.title} | ${personalInfo.location}`,
      `Email: ${personalInfo.email} | Phone: ${personalInfo.phone}`,
      `GitHub: ${personalInfo.github} | LinkedIn: ${personalInfo.linkedin}`,
      '',
      'PROFESSIONAL SUMMARY',
      personalInfo.summary,
      '',
      'TECHNICAL SKILLS',
      ...skillCategories.map(
        (cat) => `- ${cat.title}: ${cat.skills.map((s) => s.name).join(', ')}`
      ),
      '',
      'INTERNSHIP EXPERIENCE',
      ...experiences.flatMap((exp) => [
        `${exp.role} — ${exp.company} (${exp.duration})`,
        ...exp.highlights.map((h) => `  * ${h}`),
      ]),
      '',
      'PROJECTS',
      ...projects.flatMap((p) => [
        `${p.title} [${p.tech.join(', ')}]`,
        `  ${p.description}`,
      ]),
      '',
      'EDUCATION',
      ...educationList.map(
        (ed) => `${ed.degree} — ${ed.institution} (${ed.period}, ${ed.score})`
      ),
      '',
      'CERTIFICATIONS',
      ...certifications.map((c) => `- ${c.title} — ${c.issuer}`),
      '',
      'ACHIEVEMENTS',
      ...achievements.map((a) => `- ${a.title}: ${a.award}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Manjunath_Shetty_Resume.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div className="glass-card relative max-h-[88vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-700/80">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/90 px-6 py-4">
          <div>
            <h3 id="resume-modal-title" className="text-lg font-bold text-white">
              Resume Preview — {personalInfo.name}
            </h3>
            <p className="text-xs text-slate-400">
              Print as PDF or download a text copy
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white"
            >
              <Printer className="h-3.5 w-3.5 text-cyan-400" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:brightness-110"
            >
              <FileDown className="h-3.5 w-3.5" />
              Download (.txt)
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="max-h-[calc(88vh-76px)] space-y-5 overflow-y-auto p-6 text-sm text-slate-300">
          <div className="border-b border-slate-800 pb-4">
            <h4 className="text-xl font-bold text-white">{personalInfo.name}</h4>
            <p className="text-cyan-400">{personalInfo.title}</p>
            <p className="mt-1 text-xs text-slate-400">
              {personalInfo.location} • {personalInfo.email} • {personalInfo.phone}
            </p>
          </div>

          <div>
            <h5 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              Professional Summary
            </h5>
            <p className="mt-1.5 leading-relaxed">{personalInfo.summary}</p>
          </div>

          <div>
            <h5 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              Internship Experience
            </h5>
            {experiences.map((exp) => (
              <div key={exp.company} className="mt-2">
                <p className="font-semibold text-white">
                  {exp.role} — {exp.company} ({exp.duration})
                </p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-slate-300">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h5 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              Technical Skills
            </h5>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="rounded-lg bg-slate-900/60 p-2.5">
                  <p className="text-xs font-semibold text-white">{cat.title}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {cat.skills.map((s) => s.name).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              Education
            </h5>
            <div className="mt-2 space-y-1.5 text-xs">
              {educationList.map((ed) => (
                <p key={ed.degree}>
                  <span className="font-semibold text-white">{ed.degree}</span> —{' '}
                  {ed.institution} ({ed.period} | {ed.score})
                </p>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              Certifications
            </h5>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-300">
              {certifications.map((cert) => (
                <li key={cert.title}>
                  <span className="font-semibold text-white">{cert.title}</span> —{' '}
                  {cert.issuer}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
