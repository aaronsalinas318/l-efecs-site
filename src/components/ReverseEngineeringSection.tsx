import { Binary, FolderCode } from 'lucide-react';
import { FIRMWARE_NOTES, RUST_MODULES } from '../data/lefcs';

export function ReverseEngineeringSection() {
  return (
    <section id="ingenieria" className="border-b border-[#27272e] bg-[#0d0d11] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-[#f4f4f5] sm:text-3xl">
            Ingeniería inversa del protocolo SysEx (Firmware 76)
          </h2>
          <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
            Basado en la documentación pública de{' '}
            <span className="font-mono text-[#f4f4f5]">jpfaria/mvave</span> y verificado con análisis de{' '}
            <span className="font-mono text-[#f4f4f5]">data/app.so</span> (Dart AOT) y pruebas de ida y
            vuelta sobre hardware real MK-300 v76.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Firmware 76 findings (7 cols) */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#f4f4f5]">
              <Binary className="h-4 w-4 text-[#8b5cf6]" />
              <span>Hallazgos verificados en hardware</span>
            </div>

            <div className="divide-y divide-[#27272e] rounded-2xl border border-[#27272e] bg-[#18181b]">
              {FIRMWARE_NOTES.map((note) => (
                <div key={note.title} className="p-5">
                  <h3 className="text-sm font-semibold text-[#f4f4f5]">{note.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1aa] sm:text-sm">
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Binary blob format summary */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#27272e] bg-[#18181b] p-4">
                <span className="font-mono text-xs font-semibold text-[#f97316]">NAM\0 · 7836 B</span>
                <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1aa]">
                  Cabecera 14 B + 9 floats EQ + 1871 pesos A2-Lite transpuestos a{' '}
                  <span className="font-mono text-[#f4f4f5]">[k][in][out]</span> +{' '}
                  <span className="font-mono text-[#f4f4f5]">BEND</span> + 69 floats steady state.
                </p>
              </div>
              <div className="rounded-xl border border-[#27272e] bg-[#18181b] p-4">
                <span className="font-mono text-xs font-semibold text-[#3b82f6]">
                  CAB\0 · 20 B + 2048×3 B
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1aa]">
                  Cabecera 20 B con CAB Level (default 50) + 2048 muestras int24 LE remuestreadas a
                  44.1 kHz con ventana Kaiser (β 8.6, ±24 taps).
                </p>
              </div>
            </div>
          </div>

          {/* Rust Module Architecture (5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#f4f4f5]">
              <FolderCode className="h-4 w-4 text-[#3b82f6]" />
              <span>Arquitectura en Rust</span>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-[#27272e] bg-[#09090b]">
              <div className="flex items-center justify-between border-b border-[#27272e] bg-[#18181b] px-4 py-2.5">
                <span className="font-mono text-xs text-[#a1a1aa]">Cargo.toml · edition 2021</span>
                <span className="font-mono text-xs text-[#f97316]">eframe 0.37 · midir 0.11</span>
              </div>
              <ul className="divide-y divide-[#27272e]/70">
                {RUST_MODULES.map((mod) => (
                  <li key={mod.name} className="px-4 py-2.5">
                    <span className="font-mono text-xs font-medium text-[#f4f4f5]">{mod.name}</span>
                    <p className="mt-0.5 text-xs text-[#a1a1aa]">{mod.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
