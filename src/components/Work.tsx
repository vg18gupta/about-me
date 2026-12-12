import { useState } from 'react';
import { workExperiences } from '../data';

const skillsAll = [
  { label: 'Languages', items: 'JavaScript (ES6+), TypeScript, HTML5, CSS3' },
  { label: 'Frameworks', items: 'React, Next.js, Vue.js, Svelte, Node.js' },
  { label: 'State', items: 'Redux, Redux-Saga, Vuex, Zustand' },
  { label: 'Styling', items: 'Tailwind CSS, CSS-in-JS, Responsive Design' },
  { label: 'Build Tools', items: 'Webpack, Vite, Rollup, Turbopack' },
  { label: 'Performance', items: 'Core Web Vitals, Code Splitting, Bundle Optimisation' },
];

export default function Work() {
  const [activeId, setActiveId] = useState<string>(workExperiences[0].id);
  const active = workExperiences.find((w) => w.id === activeId)!;

  return (
    <section id="work" className="border-b border-border max-w-screen-xl mx-auto">
      {/* Header */}
      <div className="px-6 md:px-10 pt-10 pb-6 border-b border-border flex items-end justify-between">
        <div>
          <p className="font-mono text-[11px] text-txt-3 uppercase tracking-widest flex items-center gap-2 mb-2">
            <span className="text-green font-bold">//</span> Experience
          </p>
          <h2 className="font-sans text-xl font-semibold tracking-tight">
            Where I've <span className="text-green">worked</span>
          </h2>
        </div>
        <span className="font-mono text-xs text-txt-3">7+ yrs</span>
      </div>

      {/* Timeline + detail */}
      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] divide-y md:divide-y-0 md:divide-x divide-border">

        {/* Left — company list */}
        <div className="flex flex-col">
          {workExperiences.map((exp) => (
            <button
              key={exp.id}
              onClick={() => setActiveId(exp.id)}
              className={`group text-left px-6 md:px-8 py-5 border-b border-border transition-all duration-150 ${
                activeId === exp.id
                  ? 'bg-bg-3 border-l-2 border-l-green'
                  : 'hover:bg-bg-2 border-l-2 border-l-transparent'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span
                  className={`font-sans text-sm font-medium transition-colors ${
                    activeId === exp.id ? 'text-green' : 'text-txt group-hover:text-green'
                  }`}
                >
                  {exp.company}
                </span>
                {exp.type === 'current' && (
                  <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-green-dim text-green border border-green shrink-0">
                    current
                  </span>
                )}
              </div>
              <p className="font-mono text-[11px] text-txt-3 leading-tight">{exp.period}</p>
            </button>
          ))}
        </div>

        {/* Right — detail panel */}
        <div className="px-6 md:px-10 py-8 flex flex-col gap-6">
          {/* Role header */}
          <div className="flex flex-col gap-1 pb-6 border-b border-border">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h3 className="font-sans text-lg font-semibold text-txt">{active.role}</h3>
                <p className="font-mono text-[13px] text-green mt-0.5">@ {active.company}</p>
              </div>
              <span className="font-mono text-[11px] text-txt-3 bg-bg-3 border border-border px-3 py-1 rounded-md shrink-0">
                {active.period}
              </span>
            </div>

            {/* Stack */}
            <div className="flex flex-wrap gap-2 mt-3">
              {active.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-bg-3 text-purple border border-purple/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <ul className="flex flex-col gap-4">
            {active.highlights.map((item, i) => (
              <li key={i} className="flex gap-3 items-start group">
                <span className="font-mono text-green text-xs mt-[3px] shrink-0 opacity-60 group-hover:opacity-100 transition-opacity">
                  ▸
                </span>
                <p className="font-sans text-sm text-txt-2 leading-relaxed">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Skills strip */}
      <div className="border-t border-border">
        <div className="px-6 md:px-10 pt-6 pb-2">
          <p className="font-mono text-[11px] text-txt-3 uppercase tracking-widest flex items-center gap-2 mb-4">
            <span className="text-green font-bold">//</span> Technical skills
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x divide-y md:divide-y-0 divide-border border-t border-border">
          {skillsAll.map((skill) => (
            <div
              key={skill.label}
              className="px-5 py-4 hover:bg-bg-2 transition-colors duration-150 group"
            >
              <p className="font-mono text-[10px] text-txt-3 uppercase tracking-widest mb-2 group-hover:text-green transition-colors">
                {skill.label}
              </p>
              <p className="font-sans text-xs text-txt-2 leading-relaxed">{skill.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
