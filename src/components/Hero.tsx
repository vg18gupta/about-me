export default function Hero() {
  return (
    <section
      id="home"
      className="grid grid-cols-1 md:grid-cols-2 min-h-[calc(100vh-60px)] border-b border-border max-w-screen-xl mx-auto"
    >
      {/* Left */}
      <div className="flex flex-col justify-between gap-10 px-6 md:px-10 py-14 md:border-r border-border">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2 font-mono text-[13px] text-txt-3 animate-fade_up animation-fill-both">
            <span className="w-2 h-2 rounded-full bg-green animate-pulse_dot" />
            Open to new opportunities
          </div>

          <div className="animate-fade_up animation-fill-both animation-delay-100">
            <p className="font-sans text-txt-2 text-base font-light leading-none mb-1">Hello world, I am</p>
            <h1 className="font-sans font-semibold text-4xl md:text-5xl lg:text-6xl tracking-tight text-green leading-none mt-1">
              Vishal Gupta
            </h1>
          </div>

          <p className="font-mono text-[13px] text-purple flex items-center gap-2 animate-fade_up animation-fill-both animation-delay-200">
            <span className="text-txt-3">&gt;</span>
            Senior Software Engineer
          </p>

          <p className="font-sans text-sm text-txt-2 leading-relaxed max-w-md animate-fade_up animation-fill-both animation-delay-300">
            Results-driven engineer with{' '}
            <span className="text-txt font-medium">7+ years</span> architecting scalable web
            applications. Specialised in modern JavaScript frameworks and{' '}
            <span className="text-txt font-medium">performance optimisation</span>, consistently
            delivering measurable business impact.
          </p>

          <div className="flex gap-3 flex-wrap animate-fade_up animation-fill-both animation-delay-400">
            <a
              href="#work"
              className="font-mono text-[13px] px-5 py-2.5 rounded-lg bg-green-dim text-green border border-green hover:bg-green hover:text-bg transition-all duration-200"
            >
              ▶ View my work
            </a>
            <a
              href="mailto:vg.vishal.gupta.10@gmail.com"
              className="font-mono text-[13px] px-5 py-2.5 rounded-lg bg-transparent text-txt-2 border border-border-2 hover:bg-bg-3 hover:text-txt transition-all duration-200"
            >
              Get in touch
            </a>
            <a
              href="/Vishal_Gupta_Resume.pdf"
              download
              className="font-mono text-[13px] px-5 py-2.5 rounded-lg bg-transparent text-txt-2 border border-border-2 hover:bg-bg-3 hover:text-txt transition-all duration-200"
            >
              ↓ Download Résumé
            </a>
          </div>
        </div>
      </div>

      {/* Right — illustration */}
      <div className="flex items-center justify-center bg-bg-2 relative overflow-hidden min-h-[400px] md:min-h-0">
        <span className="absolute font-mono text-[11px] text-txt-3 tracking-widest top-5 right-5">
          Sr. SDE @ Moniepoint
        </span>

        <div className="relative flex items-center justify-center">
          <div className="absolute w-[340px] h-[340px] rounded-full border border-dashed border-border animate-spin_slow_r" />
          <div className="absolute w-[290px] h-[290px] rounded-full border border-dashed border-border animate-spin_slow" />

          <div className="w-[200px] h-[200px] rounded-full bg-bg-3 border-2 border-border-2 flex flex-col items-center justify-center gap-2 relative z-10">
            <div className="w-20 h-20 rounded-full bg-purple-dim border-2 border-purple flex items-center justify-center font-mono text-2xl font-bold text-purple">
              VG
            </div>
            <p className="font-mono text-[11px] text-txt-3">in the zone</p>
            <span className="absolute bottom-3 right-3 w-3 h-3 rounded-full bg-green border-2 border-bg-2" />
          </div>

          {[
            { label: 'React', pos: 'top-2 -left-10' },
            { label: 'TypeScript', pos: 'top-14 -right-14' },
            { label: 'Svelte 5', pos: '-bottom-2 left-2' },
            { label: 'Next.js', pos: 'bottom-10 -right-12' },
          ].map((badge) => (
            <span
              key={badge.label}
              className={`absolute ${badge.pos} font-mono text-[10px] px-2 py-1 bg-bg-3 border border-border text-txt-3 rounded`}
            >
              {badge.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
