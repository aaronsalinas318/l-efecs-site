import { Cpu, MousePointer2 } from 'lucide-react';
import TechText from './TechText';

/**
 * Engineering wordmark band directly below the Hero.
 *
 * The canvas box has a fixed responsive height, so the wordmark reserving
 * its space never shifts layout while fonts load or letters move. TechText
 * itself runs only while visible (IntersectionObserver), honors
 * prefers-reduced-motion internally (no intro, sweep or kick), and only
 * animates canvas pixels — no layout properties are touched.
 */
export function TechWordmarkSection() {
  return (
    <section id="stack" className="relative overflow-hidden border-b border-[#27272e] bg-[#09090b]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex items-center justify-center gap-2 font-mono text-xs tracking-[0.18em] text-[#a1a1aa] uppercase">
          <Cpu className="h-3.5 w-3.5 text-[#3b82f6]" strokeWidth={1.75} aria-hidden="true" />
          <span>Hardware MK-300 · software Rust</span>
        </div>

        <h2 className="sr-only">MK-300 X Rust</h2>

        {/* Fixed-height stage: zero layout shift, wordmark fits at every width. */}
        <div className="mt-8 h-44 sm:h-64 lg:h-[340px]">
          <TechText
            text="MK-300 X Rust"
            fontFamily="'Space Grotesk', 'Inter', system-ui, sans-serif"
            fontWeight={600}
            fontSize={160}
            letterSpacing={-0.02}
            color="#f4f4f5"
            highlight="Rust"
            highlightColor="#f97316"
            accentColor="#3b82f6"
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            selection
            labels
            draggable
            clickKick
            sweep
            intro="assemble"
            introDuration={1.8}
          />
        </div>

        {/* Ferris emblem + technical caption. Fixed height reserves the space,
            so the block never shifts layout; hover lifts the crab a touch
            (transform only, disabled under reduced motion). */}
        <div className="mt-10 flex h-28 flex-col items-center justify-center gap-3 sm:mt-12">
          <svg
            viewBox="64 64 896 896"
            className="h-12 w-12 text-[#f97316] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 hover:-translate-y-1 sm:h-14 sm:w-14"
            role="img"
            aria-label="Ferris, el cangrejo de Rust"
          >
            <title>Ferris · Rust</title>
            <path
              fill="currentColor"
              d="m884.8 546.93-187.28-81.2c22.36-12.93 36.52-28.73 45.36-48.5 8.84-19.77 6.36-42.08-6.57-56.03-13.15-14.17-33.72-15.58-55.62-13.28-23.92 2.47-55.02 8.79-85.77 15.35-28.16 6.01-62.72 12.91-99.06 18.93-3.08-22.83-11-45.58-23.9-65.24l53.36-42.03c16.12-12.7 19.66-25.17 14.61-38.04-5.6-14.28-28.56-36.9-52.66-53.57-15.62-10.81-31.35-19.1-43.63-21.44-11.04-2.11-23.32 1.48-34.76 10.13l-45.33 34.27c-19.89-10-44.22-15.78-70.79-15.78-11.53 0-22.87 1.11-33.7 3.19l-34.4-45.45c-9.6-12.68-21.56-19.36-33.77-18.85-13.57.56-30.55 10.42-48.65 22.24-19.64 12.82-40.29 29.15-56.95 45.58-12.13 11.96-19.06 24.09-16.99 35.42 2.3 12.59 13.13 20.83 30.7 26.28l58.58 18.18c-12.08 19.09-19.78 40.87-22.9 63.36-34.9-5.74-68.1-12.22-95.26-17.87-31.15-6.48-61.02-12.29-83.39-11.38-20.5.83-38.24 8.95-46.83 24.65-8.59 15.7-6.72 36.26 4.98 51.63 9.13 12 22.36 22.34 40.29 30.03L352.4 500l-187.2 81.23c-26.38 11.45-42.33 25.93-47.4 43-5.07 17.07 1.85 36.34 18.32 51 16.47 14.66 54.06 41.06 81.22 57.95 27.16 16.89 55.15 20.27 66.33 14.62 11.18-5.65 14.34-15.44 10.1-29.08L279 669.33c46.38 14.7 102.01 26.12 162.27 33.01 2.42 40.06-3.06 83.77-16.02 128.12l-32.33 110.65c-4.31 14.76-1.6 25.94 8.03 33.2 9.63 7.26 27.92 7.61 45.8-.64 17.88-8.25 30.85-12.67 49.18-20.23 35.21-14.53 62.82-33.05 84.36-56.47 21.54-23.42 34.1-67.64 31.66-110.18 42.38-.71 83.68-3.9 121.77-8.95l-.98 122.39c-.1 14.41 6.39 24.21 19.22 29.08 12.83 4.87 27.56 1.27 43.87-7.17 16.31-8.44 31.87-18.35 46.8-30.79 16.32-13.6 28.7-29.99 37.35-49.47 8.65-19.48 12.09-43.17 10.32-71.37l-6.06-96.75c59.62-6.51 114.87-17.33 161.03-31.43l-13.63 60.94c-3.11 13.91 1.05 24.15 12.27 30.25 11.22 6.1 30.64 5.01 55.25-5.1 24.61-10.11 54.74-28.98 77.15-48.48 22.41-19.5 41.63-41.38 57.29-65.19 6.62-10.07 9.7-19.81 7.17-28.46-3.95-13.51-21.84-24.7-56.22-39.26zM405.34 404.5c0-10.34 8.38-18.72 18.72-18.72s18.72 8.38 18.72 18.72-8.38 18.72-18.72 18.72-18.72-8.38-18.72-18.72zm215.08 0c0-10.34 8.38-18.72 18.72-18.72s18.72 8.38 18.72 18.72-8.38 18.72-18.72 18.72-18.72-8.38-18.72-18.72z"
            />
          </svg>
          <p className="font-mono text-xs text-[#a1a1aa]">Escrito en Rust · Cero dependencias pesadas · ALSA MIDI nativo</p>
        </div>

        <div className="mt-4 flex flex-col items-center gap-3 text-center">
          <p className="max-w-[62ch] text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
            El pedal <span className="font-medium text-[#f4f4f5]">M-VAVE MK-300</span> gobernado por un editor
            nativo escrito en <span className="font-mono text-[#f4f4f5]">Rust</span>: protocolo SysEx
            reverseingenierizado, ALSA USB-MIDI y 359 modelos sin salir de Linux.
          </p>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#52525b]">
            <MousePointer2 className="h-3.5 w-3.5 text-[#3b82f6]" strokeWidth={1.75} aria-hidden="true" />
            Pasa el cursor, arrastra una letra o haz clic para patearla
          </p>
        </div>
      </div>
    </section>
  );
}
