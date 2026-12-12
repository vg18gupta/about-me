const socials = [
  { label: 'GitHub', href: 'https://github.com/vg18gupta' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vishal-gupta-611520164/' },
  { label: 'Email', href: 'mailto:vg.vishal.gupta.10@gmail.com' },
];

export default function Footer() {
  return (
    <footer className="border-t border-border max-w-screen-xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex gap-5 flex-wrap justify-center">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            className="font-mono text-xs text-txt-3 hover:text-green transition-colors duration-150"
          >
            {s.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
