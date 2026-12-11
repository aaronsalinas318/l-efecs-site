import { ArrowDown, Cpu, GitBranch, Usb } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';

const GITHUB_URL = 'https://github.com/ezerfrlux/L-EFECS';

/**
 * Scroll-linked settle for the app preview.
 *
 * The shell measures the layout position and is never transformed; the inner
 * window carries the motion, so the progress reading can't feed back into
 * itself. Styles are written on the node (no per-frame React renders), and the
 * window latches once settled so scrolling back up doesn't undo the reveal.
 */
function usePreviewSettle() {
  const shellRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const shell = shellRef.current;
    const frame = frameRef.current;
    if (!shell || !frame) return;

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let settled = false;

    const settle = () => {
      frame.style.opacity = '1';
      frame.style.transform = 'none';
      frame.style.willChange = '';
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    const measure = () => {
      raf = 0;
      if (settled) return;

      const viewport = window.innerHeight;
      const { top } = shell.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (viewport - top) / (viewport * 0.75)));
      const eased = 1 - Math.pow(1 - progress, 3);

      if (eased >= 0.999) {
        settled = true;
        settle();
        window.removeEventListener('scroll', schedule);
        return;
      }

      frame.style.opacity = (0.35 + eased * 0.65).toFixed(3);
      frame.style.transform = `translate3d(0, ${((1 - eased) * 28).toFixed(2)}px, 0) scale(${(
        0.985 +
        eased * 0.015
      ).toFixed(4)})`;
      frame.style.willChange = 'transform, opacity';
    };

    const onMotionChange = () => {
      if (!reduceQuery.matches) return;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      settled = true;
      settle();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };

    if (reduceQuery.matches) {
      settled = true;
      settle();
    } else {
      measure();
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
    }

    reduceQuery.addEventListener('change', onMotionChange);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduceQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return [shellRef, frameRef] as const;
}

export function Hero() {
  const [previewShellRef, previewFrameRef] = usePreviewSettle();

  return (
    <section className="relative overflow-hidden border-b border-[#27272e] bg-[#09090b] pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(59,130,246,0.12),transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h1
            data-enter
            className="text-4xl font-bold tracking-[-0.03em] text-[#f4f4f5] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            Editor nativo para Linux del pedal M-VAVE MK-300.
          </h1>

          <p
            data-enter
            data-enter-delay="1"
            className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#a1a1aa] sm:text-lg"
          >
            Escrito en Rust con <span className="font-mono text-[#f4f4f5]">egui</span> y{' '}
            <span className="font-mono text-[#f4f4f5]">midir</span>. Reemplazo libre de la app Windows M-EFCS:
            edita los 160 slots por USB-MIDI, reordena la cadena de 11 bloques en vivo e importa capturas{' '}
            <span className="text-[#f4f4f5]">NAM A2-Lite</span> e <span className="text-[#f4f4f5]">IRs WAV</span>{' '}
            directamente en Linux.
          </p>

          <div data-enter data-enter-delay="2" className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#cadena"
              className="group inline-flex items-center gap-2 rounded-[10px] border border-[#3b82f6] bg-[#3b82f6] px-4 py-2.5 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#2563eb] active:scale-[0.97]"
            >
              <span>Probar cadena interactiva</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-y-0.5"
                strokeWidth={1.75}
              />
            </a>

            <a
              href="#ingenieria"
              className="group inline-flex items-center gap-2 rounded-[10px] border border-[#3a3a44] bg-[#18181b] px-4 py-2.5 text-sm font-medium text-[#f4f4f5] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#3b82f6] hover:bg-[#232329] active:scale-[0.97]"
            >
              <Cpu className="h-4 w-4 text-[#f97316]" strokeWidth={1.75} />
              <span>Ingeniería inversa v76</span>
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ver el código fuente de L-EFCS en GitHub (se abre en una pestaña nueva)"
              className="group inline-flex items-center gap-2 rounded-[10px] border border-[#3a3a44] bg-[#18181b] px-4 py-2.5 text-sm font-medium text-[#f4f4f5] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#3b82f6] hover:bg-[#232329] active:scale-[0.97]"
            >
              <GitBranch
                className="h-4 w-4 text-[#a1a1aa] transition-[transform,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-px group-hover:text-[#f4f4f5]"
                strokeWidth={1.75}
              />
              <span>Ver en GitHub</span>
            </a>

            <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#a1a1aa] lg:ml-3 lg:w-auto">
              <span className="group inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#f4f4f5]">
                <Usb
                  className="h-3.5 w-3.5 text-[#22c55e] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110"
                  strokeWidth={1.75}
                />
                ALSA USB-MIDI
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums transition-colors duration-150 hover:text-[#f4f4f5]">
                359 modelos
                <span aria-hidden="true" className="text-[#52525b]">
                  ·
                </span>
                160 slots
              </span>
            </div>
          </div>
        </div>

        <div ref={previewShellRef} className="mt-12">
          <div
            ref={previewFrameRef}
            className="overflow-hidden rounded-2xl border border-[#3a3a44] bg-[#0d0d11] shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center justify-between border-b border-[#27272e] bg-[#141418] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a44]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a44]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a44]" />
              </div>
              <span className="font-mono text-xs text-[#a1a1aa]">l-efcs — M-VAVE MK-300 (ALSA MIDI 1)</span>
              <span className="font-mono text-xs text-[#22c55e]">MIT</span>
            </div>
            <img
              src="/screenshot.png"
              width={1920}
              height={1200}
              alt="Interfaz gráfica de L-EFCS mostrando la cadena de 11 bloques, lista de 160 presets y perillas del amplificador"
              className="block h-auto w-full select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
