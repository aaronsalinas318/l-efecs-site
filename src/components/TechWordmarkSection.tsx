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
            accentColor="#f97316"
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

        {/* Rust logo + technical caption. Fixed height reserves the space,
            so the block never shifts layout; hover lifts the logo a touch
            (transform only, disabled under reduced motion). The img's
            intrinsic 460x460 reserves its box before load: zero CLS. */}
        <div className="-mt-14 flex flex-col items-center gap-4 sm:-mt-20">
          <img
            src="/rust-logo.webp"
            width={460}
            height={460}
            alt="Ferris, el cangrejo de Rust"
            className="h-40 w-40 object-contain transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 hover:-translate-y-1 sm:h-56 sm:w-56 lg:h-72 lg:w-72"
          />
          <p className="font-mono text-xs text-[#a1Escrito en Rust con egui y midir. Reemplazo libre de la app Windows M-EFCS: edita los 160 slots por USB-MIDI, reordena la cadena de 11 bloques en vivo e importa capturas NAM A2-Lite e IRs WAV directamente en Linux.a1aa]">
            Escrito en Rust · Cero dependencias pesadas · ALSA MIDI nativo
          </p>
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
