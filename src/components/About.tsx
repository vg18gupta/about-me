const skills = [
  { label: 'Frontend', items: 'React · Next.js · TypeScript · Tailwind' },
  { label: 'Backend', items: 'Node.js · Express · PostgreSQL · Redis' },
  { label: 'Tooling', items: 'Vite · Vitest · Docker · GitHub Actions' },
  { label: 'Design', items: 'Figma · Storybook · Radix UI · Framer' },
  { label: 'Cloud', items: 'Vercel · AWS · Cloudflare · Railway' },
  { label: 'Learning', items: 'Rust · WebAssembly · Bun · Hono' },
];

const tags = ['engineer', 'tinkerer', 'mentor', 'writer', 'learner'];
const activeTags = ['engineer', 'tinkerer'];

export default function About() {
  return (
    <section
      id="about"
      className="grid grid-cols-1 md:grid-cols-[280px_1fr] border-b border-border max-w-screen-xl mx-auto"
    >
      {/* Sidebar */}
      <div className="px-6 md:px-10 py-12 md:border-r border-border border-b md:border-b-0 flex flex-col gap-5">
        <p className="font-mono text-[11px] text-txt-3 uppercase tracking-widest flex items-center gap-2">
          <span className="text-green font-bold">//</span> About
        </p>
        <h2 className="font-sans text-2xl font-semibold tracking-tight">
          Who <span className="text-green">I am</span>
        </h2>
        <p className="font-sans text-[13px] text-txt-3 leading-relaxed">
          A builder. A thinker. Occasionally a breaker of production.
        </p>
        <div className="flex flex-wrap gap-2 mt-1">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`font-mono text-[11px] px-2.5 py-1 rounded border transition-colors ${
                activeTags.includes(tag)
                  ? 'border-purple text-purple bg-purple-dim'
                  : 'border-border text-txt-3 bg-bg-2'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-6 md:px-10 py-12 flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <p className="font-sans text-sm text-txt-2 leading-[1.9]">
            I'm a{' '}
            <span className="text-txt font-medium">software engineer</span>,{' '}
            <span className="text-green">tinkerer</span>,{' '}
            <span className="text-green">product thinker</span>, and{' '}
            <span className="text-green">mentor</span> with{' '}
            <span className="text-txt font-medium">5+ years</span> of hands-on experience
            architecting delightful and performant UIs for industry-leading SaaS products.
          </p>
          <p className="font-sans text-sm text-txt-2 leading-[1.9]">
            Currently working as{' '}
            <span className="text-txt font-medium">SDE-II @ BuildCo</span>, where I architect and
            maintain advanced features on a no-code bot builder — enabling businesses to create
            sophisticated automations without writing a line of code.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {skills.map((skill) => (
            <div
              key={skill.label}
              className="bg-bg-2 border border-border rounded-xl p-4 hover:border-border-2 transition-colors duration-200"
            >
              <p className="font-mono text-[10px] text-txt-3 uppercase tracking-widest mb-2">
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
