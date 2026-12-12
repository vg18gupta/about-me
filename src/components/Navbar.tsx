import { useState } from 'react';
import { navLinks } from '../data';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-bg border-b border-border">
      <div className="flex items-center justify-between px-6 md:px-10 h-14 md:h-[60px] max-w-screen-xl mx-auto">
        {/* Logo */}
        <a href="#home" className="font-mono text-sm text-green tracking-wide font-bold">
          VG
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-[13px] text-txt-2 hover:text-txt hover:bg-bg-3 px-3 py-1.5 rounded-md transition-all duration-150"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>


        {/* Mobile hamburger */}
        <button
          className="md:hidden text-txt-2 hover:text-txt transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-bg-2 px-6 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-sm text-txt-2 hover:text-green py-2 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
