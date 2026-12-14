import { projects } from '../data';

export default function Projects() {
  return (
    <section id="projects" className="border-b border-border max-w-screen-xl mx-auto">
      {/* Header */}
      <div className="flex items-end justify-between px-6 md:px-10 pt-10 pb-6 border-b border-border">
        <h2 className="font-sans text-xl font-semibold tracking-tight">
          Recent <span className="text-green">projects</span>
        </h2>
        <a
          href="https://github.com/vg18gupta"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-txt-3 hover:text-green flex items-center gap-1.5 transition-colors duration-150"
        >
          All projects <span>→</span>
        </a>
      </div>

      {/* Rows */}
      <ul>
        {projects.map((project, i) => (
          <li key={project.id}>
            <div className="group grid grid-cols-[48px_1fr] md:grid-cols-[48px_1fr_auto] items-center gap-4 md:gap-6 px-6 md:px-10 py-6 border-b border-border last:border-b-0 hover:bg-bg-2 transition-colors duration-150">
              {/* Number */}
              <span className="font-mono text-xs text-txt-3 pt-0.5">
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* Info */}
              <div className="min-w-0">
                <h3 className="font-sans text-[15px] font-medium text-txt group-hover:text-green transition-colors duration-150 mb-1">
                  {project.name}
                </h3>
                <p className="font-sans text-xs text-txt-3 leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                <div className="flex gap-2 mt-2">
                  {project.url && project.url !== '#' && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-purple-dim text-purple border border-purple/30 hover:bg-purple/20 transition-colors"
                    >
                      Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-bg-3 text-green border border-green/30 hover:bg-green-dim transition-colors"
                    >
                      GitHub
                    </a>
                  )}
                  {project.blog && (
                    <a
                      href={project.blog}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-bg-3 text-txt-2 border border-border hover:bg-bg-2 transition-colors"
                    >
                      Blog
                    </a>
                  )}
                </div>
              </div>

              {/* Stack */}
              <div className="hidden md:flex items-center gap-4">
                <div className="flex flex-wrap gap-1.5 justify-end">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-bg-3 text-txt-3 border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
