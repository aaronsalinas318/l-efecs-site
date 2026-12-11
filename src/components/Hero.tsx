import { ArrowDown, Cpu, GitBranch, Usb } from 'lucide-react';

const GITHUB_URL = 'https://github.com/ezerfrlux/L-EFECS';

export function Hero() {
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
              className="inline-flex items-center gap-2 rounded-[10px] border border-[#3b82f6] bg-[#3b82f6] px-4 py-2.5 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#2563eb] active:scale-[0.97]"
            >
              <span>Probar cadena interactiva</span>
              <ArrowDown className="h-4 w-4" strokeWidth={1.75} />
            </a>

            <a
              href="#ingenieria"
              className="inline-flex items-center gap-2 rounded-[10px] border border-[#3a3a44] bg-[#18181b] px-4 py-2.5 text-sm font-medium text-[#f4f4f5] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#3b82f6] hover:bg-[#232329] active:scale-[0.97]"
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

            <div className="flex w-full items-center gap-4 text-xs text-[#a1a1aa] lg:ml-3 lg:w-auto">
              <span className="inline-flex items-center gap-1.5">
                <Usb className="h-3.5 w-3.5 text-[#22c55e]" strokeWidth={1.75} />
                ALSA USB-MIDI
              </span>
              <span className="font-mono tabular-nums">359 modelos · 160 slots</span>
            </div>
          </div>
        </div>

        <div
          data-enter
          data-enter-delay="3"
          className="mt-12 overflow-hidden rounded-2xl border border-[#3a3a44] bg-[#0d0d11] shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85)]"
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
            alt="Interfaz gráfica de L-EFCS mostrando la cadena de 11 bloques, lista de 160 presets y perillas del amplificador"
            className="block w-full select-none object-cover"
          />
        </div>
      </div>
    </section>
  );
}
