import { Terminal } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '#cadena', label: 'Cadena' },
  { href: '#funciones', label: 'Funciones' },
  { href: '#ingenieria', label: 'Ingeniería' },
  { href: '#cli', label: 'CLI' },
  { href: '#roadmap', label: 'Roadmap' },
];

export function Navbar() {
  // Sync init: a mid-page refresh must open frosted, never flash transparent.
  const [scrolled, setScrolled] = useState(() => window.scrollY > 16);

  // Transparent at the top of the stage so the glyph field shows through;
  // solid once scrolled so links stay readable over any section below.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > 16);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
        scrolled
          ? 'border-b border-[#27272e] bg-[#09090b]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent backdrop-blur-0'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <a href="#" className="flex items-center gap-2.5 text-[#f4f4f5] transition-opacity hover:opacity-90">
            {/* <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#3a3a44] bg-[#18181b]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2" y="7" width="2.5" height="7" rx="1" fill="#8b5cf6" />
                <rect x="6.75" y="3" width="2.5" height="11" rx="1" fill="#f97316" />
                <rect x="11.5" y="5" width="2.5" height="9" rx="1" fill="#3b82f6" />
              </svg>
            </span> */}
            <span className="font-semibold tracking-tight text-sm sm:text-base">L-EFCS</span>
            <span className="hidden text-xs text-[#a1a1aa] sm:inline">MK-300</span>
          </a>

          {/* <div className="hidden items-center gap-2 rounded-full border border-[#27272e] bg-[#18181b] px-2.5 py-1 text-xs md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
            <span className="text-[#f4f4f5]">MK300 MIDI 1</span>
            <span className="font-mono text-[#22c55e]">v76</span>
          </div> */}
        </div>

        <nav aria-label="Navegación principal" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex items-center text-sm text-[#a1a1aa] transition-colors duration-150 hover:text-[#f4f4f5]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#cli"
            className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#3a3a44] bg-[#18181b] px-3 py-1.5 text-xs font-medium text-[#f4f4f5] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#3b82f6] hover:bg-[#232329] active:scale-[0.97]"
          >
            <Terminal className="h-3.5 w-3.5 text-[#a1a1aa]" strokeWidth={1.75} />
            <span>cargo run</span>
          </a>
        </div>
      </div>
    </header>
  );
}
