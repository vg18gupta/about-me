import { blogPosts } from '../data';

export default function Blog() {
  return (
    <section id="blog" className="border-b border-border max-w-screen-xl mx-auto">
      {/* Header */}
      <div className="flex items-end justify-between px-6 md:px-10 pt-10 pb-6 border-b border-border">
        <h2 className="font-sans text-xl font-semibold tracking-tight">
          Writing
        </h2>
        <a
          href="https://medium.com/@vg.vishal.gupta.10"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-txt-3 hover:text-green flex items-center gap-1.5 transition-colors duration-150"
        >
          All posts <span>→</span>
        </a>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
        {blogPosts.map((post) => (
          <a
            key={post.slug}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-3 px-6 md:px-8 py-8 cursor-pointer hover:bg-bg-2 transition-colors duration-150"
          >
            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] px-2 py-0.5 rounded bg-bg-3 text-txt-3 border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h3 className="font-sans text-[15px] font-medium text-txt leading-snug group-hover:text-green transition-colors duration-150">
              {post.title}
            </h3>

            {/* Description */}
            <p className="font-sans text-xs text-txt-3 leading-relaxed flex-1">
              {post.description}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between mt-auto pt-2">
              <span className="font-mono text-[11px] text-txt-3">{post.date}</span>
              <span className="text-txt-3 group-hover:text-green group-hover:translate-x-1 transition-all duration-150">
                →
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
