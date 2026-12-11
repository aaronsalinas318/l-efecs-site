import { GitBranch } from 'lucide-react';

const GITHUB_URL = 'https://github.com/ezerfrlux/L-EFECS';

export function Hero() {
  // Fixed navbar overlays the top; the GradientASCII stage in App.tsx fills
  // this 100svh section behind both the navbar and the bottom-anchored copy.
  // The app screenshot lives in AppPreviewSection, below the wordmark band.
  return (
    <section className="relative overflow-hidden border-b border-[#27272e]">
      {/* 100svh stage: field fills the viewport, copy anchored to its bottom. */}
      <div className="relative mx-auto flex min-h-svh w-full max-w-6xl flex-col justify-end px-4 pt-14 pb-12 sm:px-6 sm:pb-16">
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
            Escrito en <span className="font-bold text-[#f97316]">Rust</span> con <span className="font-mono text-[#f4f4f5]">egui</span> y{' '}
            <span className="font-mono text-[#f4f4f5]">midir</span>. Reemplazo libre de la app Windows M-EFCS:
            edita los 160 slots por USB-MIDI, reordena la cadena de 11 bloques en vivo e importa capturas{' '}
            <span className="text-[#f4f4f5]">NAM A2-Lite</span> e <span className="text-[#f4f4f5]">IRs WAV</span>{' '}
            directamente en Linux.
          </p>

          <div data-enter data-enter-delay="2" className="mt-8 flex flex-wrap items-center gap-3">
            {/* <a
              href="#cadena"
              className="group inline-flex items-center gap-2 rounded-[10px] border border-[#3b82f6] bg-[#3b82f6] px-4 py-2.5 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#2563eb] active:scale-[0.97]"
            >
              <span>Probar cadena interactiva</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-y-0.5"
                strokeWidth={1.75}
              />
            </a> */}

            {/* <a
              href="#ingenieria"
              className="group inline-flex items-center gap-2 rounded-[10px] border border-[#3a3a44] bg-[#18181b] px-4 py-2.5 text-sm font-medium text-[#f4f4f5] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#3b82f6] hover:bg-[#232329] active:scale-[0.97]"
            >
              <Cpu className="h-4 w-4 text-[#f97316]" strokeWidth={1.75} />
              <span>Ingeniería inversa v76</span>
            </a> */}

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
              <span>Repositorio Github</span>
            </a>

            <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#a1a1aa] lg:ml-3 lg:w-auto">
              {/* <span className="group inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#f4f4f5]">
                <Usb
                  className="h-3.5 w-3.5 text-[#22c55e] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110"
                  strokeWidth={1.75}
                />
                ALSA USB-MIDI
              </span> */}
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
      </div>
    </section>
  );
}

