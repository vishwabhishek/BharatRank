import React from 'react';
import { X, Printer, Mail, Phone, MapPin } from 'lucide-react';
import type { Candidate } from '../types';

// Custom inline SVG GitHub Icon to prevent lucide-react export issues
const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" {...props}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

// Custom inline SVG LinkedIn Icon to prevent lucide-react export issues
const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

interface AtsResumeProps {
  candidate: Candidate;
  onClose: () => void;
}

export const AtsResume: React.FC<AtsResumeProps> = ({ candidate, onClose }) => {
  // Generate mock contact information for the resume
  const email = `${candidate.name.toLowerCase().replace(/\s+/g, '.')}@example.com`;
  const phone = '+91 98765 43210';
  const linkedin = `linkedin.com/in/${candidate.name.toLowerCase().replace(/\s+/g, '-')}`;

  // Custom bullet points based on verified evidence
  const getExperienceBullets = () => {
    if (candidate.id === 'cand_01') {
      return [
        {
          role: "Software Developer",
          company: "Indie Shipped Projects",
          period: "Jan 2025 — Present",
          bullets: [
            "Built an async background task scheduler in Python using FastAPI, reducing service response latency by 42% via custom rate-limiting queues.",
            "Optimized PostgreSQL database migrations and composite indexing on 2.5M transactional logs, reducing query planning time by 38%.",
            "Configured multi-stage production Docker configurations for FastAPI services, achieving a 65% reduction in final image size."
          ]
        },
        {
          role: "Trainee UI Developer",
          company: "TechOps India",
          period: "Jul 2024 — Dec 2024",
          bullets: [
            "Refactored e-commerce cart state management using custom React hooks, decreasing unnecessary rendering overhead by 40%."
          ]
        }
      ];
    } else if (candidate.id === 'cand_03') {
      return [
        {
          role: "Python Developer",
          company: "Operations Automation Suite",
          period: "Mar 2024 — Present",
          bullets: [
            "Developed an automated ticketing parser script in Python, processing over 10,000 raw tickets in under 4 seconds.",
            "Architected webhooks API receiver using FastAPI, handling custom token authentications and database transactions.",
            "Designed and styled ticket monitoring dashboards using React and Tailwind CSS, increasing operator task speed by 25%."
          ]
        }
      ];
    } else if (candidate.id === 'cand_02') {
      return [
        {
          role: "Lead Software Architect",
          company: "Enterprise Boilerplate Systems",
          period: "2020 — Present",
          bullets: [
            "Managed legacy React architectures and configured Kubernetes manifests templates for deployments.",
            "Maintained internal codebase repositories using standard FastAPI templates."
          ]
        }
      ];
    } else {
      return [
        {
          role: "Software Engineer",
          company: "Standard Tech Solutions",
          period: "2023 — Present",
          bullets: [
            "Built CRUD interface endpoints using Python, Express and MongoDB for administrative workflows.",
            "Maintained front-end dashboards in React, executing styling changes and layout updates."
          ]
        }
      ];
    }
  };

  const expHistory = getExperienceBullets();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto print:p-0 print:bg-white print:static print:inset-auto">
      {/* On-screen Wrapper Container */}
      <div className="bg-white w-full max-w-4xl rounded-sm shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border border-stone-300 print:shadow-none print:border-none print:max-h-full print:overflow-visible">
        
        {/* On-screen Toolbar (Hidden when printing) */}
        <div className="bg-stone-100 px-6 py-3 border-b border-stone-200 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase bg-slate-600 text-white px-2 py-0.5 rounded-sm tracking-wider font-bold">
              ATS 2026 SPEC
            </span>
            <span className="text-xs text-stone-500 font-mono">
              Inter Single-Column Swiss Layout
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 bg-slate-600 hover:bg-slate-700 text-white font-mono text-xs uppercase tracking-wider py-1.5 px-3 rounded-sm shadow-sm transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-stone-200 text-stone-500 rounded-full transition-colors cursor-pointer"
              title="Close Resume Viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE RESUME CANVAS */}
        <div className="flex-grow overflow-y-auto p-8 md:p-12 print:overflow-visible print:p-0">
          
          {/* Main Paper Content: Styled exactly to specs */}
          <div className="mx-auto w-full max-w-[8.5in] min-h-[11in] text-[#111827] bg-white font-sans leading-relaxed text-[10.5pt] print:min-h-0">
            
            {/* Header Block: Name + Subtitle */}
            <div className="text-center mb-6">
              <h2 className="font-sans font-bold tracking-tight text-[#111827] text-[24pt] leading-none mb-1.5">
                {candidate.name}
              </h2>
              <p className="text-slate-600 font-mono uppercase text-[10pt] tracking-widest font-medium">
                {candidate.headline_from_resume.replace('➔', '|')}
              </p>
              
              {/* Contact Information (Outline monochrome 14px icons) */}
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 mt-3 text-[9pt] text-[#4b5563] border-b border-stone-200/80 pb-4">
                <span className="flex items-center gap-1 font-mono">
                  <Mail className="w-3.5 h-3.5 text-[#64748b]" /> {email}
                </span>
                <span className="text-stone-300">•</span>
                <span className="flex items-center gap-1 font-mono">
                  <Phone className="w-3.5 h-3.5 text-[#64748b]" /> {phone}
                </span>
                <span className="text-stone-300">•</span>
                <span className="flex items-center gap-1 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-[#64748b]" /> {candidate.location}
                </span>
                <span className="text-stone-300">•</span>
                <a href={`https://github.com/${candidate.github}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 font-mono text-[#111827] hover:text-slate-600">
                  <GithubIcon /> github.com/{candidate.github}
                </a>
                <span className="text-stone-300">•</span>
                <a href={`https://${linkedin}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 font-mono text-[#111827] hover:text-slate-600">
                  <LinkedinIcon /> {linkedin}
                </a>
              </div>
            </div>

            {/* Resume Summary */}
            <section className="mb-6">
              <h3 className="font-sans font-semibold uppercase text-slate-700 text-[12pt] tracking-wider mb-2 border-b border-stone-200 pb-0.5">
                Professional Summary
              </h3>
              <p className="text-[10pt] text-[#374151] leading-relaxed">
                Result-oriented software engineer with a verified record of building and optimizing production-grade tools. 
                Proficient in asynchronous backend services, API architectural design, and responsive frontend structures. 
                Bypasses theoretical conventions to focus on shipping original code and tuning system bottlenecks.
              </p>
            </section>

            {/* Technical Skills */}
            <section className="mb-6">
              <h3 className="font-sans font-semibold uppercase text-slate-700 text-[12pt] tracking-wider mb-2 border-b border-stone-200 pb-0.5">
                Technical Skills
              </h3>
              <div className="grid grid-cols-12 gap-y-1.5 text-[10pt]">
                <div className="col-span-3 font-semibold text-[#4b5563]">Languages:</div>
                <div className="col-span-9 text-[#374151] font-mono">Python, TypeScript, SQL, JavaScript, HTML/CSS</div>
                
                <div className="col-span-3 font-semibold text-[#4b5563]">Frameworks:</div>
                <div className="col-span-9 text-[#374151] font-mono">FastAPI, React, Express, Flask, Tailwind CSS</div>
                
                <div className="col-span-3 font-semibold text-[#4b5563]">Databases & Infrastructure:</div>
                <div className="col-span-9 text-[#374151] font-mono">PostgreSQL, Docker, Kubernetes, MongoDB</div>
              </div>
            </section>

            {/* Experience */}
            <section className="mb-6">
              <h3 className="font-sans font-semibold uppercase text-slate-700 text-[12pt] tracking-wider mb-3 border-b border-stone-200 pb-0.5">
                Professional Experience
              </h3>
              
              <div className="space-y-4">
                {expHistory.map((job, idx) => (
                  <div key={idx} className="group">
                    <div className="flex items-center justify-between text-[11pt] mb-1">
                      <div>
                        <span className="font-bold text-[#111827]">{job.role}</span>
                        <span className="text-[#6b7280] font-normal font-sans"> at </span>
                        <span className="font-semibold text-slate-800">{job.company}</span>
                      </div>
                      <span className="text-[9pt] font-mono text-[#4b5563] font-medium">{job.period}</span>
                    </div>
                    <ul className="list-disc pl-5 space-y-1 text-[10pt] text-[#374151] leading-relaxed">
                      {job.bullets.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="pl-1">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className="mb-6">
              <h3 className="font-sans font-semibold uppercase text-slate-700 text-[12pt] tracking-wider mb-3 border-b border-stone-200 pb-0.5">
                Technical Projects
              </h3>
              
              <div>
                <div className="flex items-center justify-between text-[11pt] mb-1">
                  <div>
                    <span className="font-bold text-[#111827]">Core Systems Ledger (BharatRank Integration)</span>
                    <span className="text-stone-400 font-mono text-[9pt] ml-2">FastAPI, React, Tailwind CSS</span>
                  </div>
                  <span className="text-[9pt] font-mono text-[#4b5563] font-medium">2026</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-[10pt] text-[#374151] leading-relaxed">
                  <li className="pl-1">
                    Integrated asynchronous data-ingest pipelines with multi-stage verification logs, verifying commits for 100% of candidate inputs.
                  </li>
                  <li className="pl-1">
                    Designed Swiss-grid styled audit dashboard using React and Tailwind CSS, improving recruiters' portfolio scan efficiency by 35%.
                  </li>
                </ul>
              </div>
            </section>

            {/* Education */}
            <section className="mb-6">
              <h3 className="font-sans font-semibold uppercase text-slate-700 text-[12pt] tracking-wider mb-2 border-b border-stone-200 pb-0.5">
                Education
              </h3>
              <div className="flex items-center justify-between text-[10.5pt]">
                <div>
                  <span className="font-bold text-[#111827]">{candidate.education.split(',')[0]}</span>
                  {candidate.education.includes(',') && (
                    <span className="text-[#374151]"> — {candidate.education.substring(candidate.education.indexOf(',') + 1).trim()}</span>
                  )}
                </div>
                <span className="text-[9pt] font-mono text-[#4b5563] font-medium">Class of 2024</span>
              </div>
            </section>

          </div>
        </div>

      </div>
    </div>
  );
};
