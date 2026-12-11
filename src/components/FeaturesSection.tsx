import { Download, HardDrive, Radio, Sliders } from 'lucide-react';
import { IMPORT_TABLE } from '../data/lefcs';

/**
 * Feature band: one flat ground, hairline rules instead of nested cards.
 *
 * Structure follows the hero's language — a wide ground (#09090b), one
 * type hierarchy, a single orange accent, and rules doing the work that
 * panels used to do. Content is unchanged: the three-step flow, the three
 * capability blocks and the importer table are the same strings, in the
 * same order.
 *
 * Motion is deliberately almost absent: the section is informational and
 * read repeatedly, so only one affordance reacts to the pointer (the step
 * label's underline, transform-only, 300ms ease-out). No scroll reveals —
 * nothing here should make the reader wait.
 */
export function FeaturesSection() {
  return (
    <section id="funciones" className="border-b border-[#27272e] bg-[#09090b]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        {/* Header: heading left, the operational note right, split by a rule. */}
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <h2 className="text-[1.75rem] leading-[1.12] font-bold tracking-[-0.03em] text-[#f4f4f5] sm:text-3xl lg:col-span-7 lg:text-[2.5rem]">
            Control completo del MK-300 sin abrir Windows
          </h2>
          <p className="max-w-[52ch] text-sm leading-relaxed text-[#a1a1aa] sm:text-base lg:col-span-5 lg:border-l lg:border-[#27272e] lg:pl-8">
            Cada operación está diseñada para respetar la memoria flash del pedal: lectura segura al
            conectar, edición en buffer volátil y verificación tras cada guardado.
          </p>
        </div>

        {/* Three-step flow: one rule-separated row, not three nested cards. */}
        <ol className="mt-14 grid border-t border-[#27272e] sm:mt-16 lg:grid-cols-3">
          <li className="group border-b border-[#27272e] py-7 last:border-b-0 lg:border-b-0 lg:border-l lg:border-[#27272e] lg:px-8 lg:py-8 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0">
            <span className="relative inline-block font-mono text-xs text-[#f97316]">
              1. Conexión
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-[#f4f4f5] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-x-100 motion-reduce:transition-none [@media(hover:none)]:hidden"
              />
            </span>
            <p className="mt-4 text-base font-medium text-[#f4f4f5]">Lectura de banco</p>
            <p className="mt-1.5 max-w-[38ch] text-sm leading-relaxed text-[#a1a1aa]">
              160 slots reales + firmware <span className="font-mono text-[#f4f4f5]">v76</span>.
            </p>
          </li>

          <li className="group border-b border-[#27272e] py-7 last:border-b-0 lg:border-b-0 lg:border-l lg:border-[#27272e] lg:px-8 lg:py-8 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0">
            <span className="relative inline-block font-mono text-xs text-[#f97316]">
              2. Edición
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-[#f4f4f5] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-x-100 motion-reduce:transition-none [@media(hover:none)]:hidden"
              />
            </span>
            <p className="mt-4 text-base font-medium text-[#f4f4f5]">Edit buffer 448 B</p>
            <p className="mt-1.5 max-w-[38ch] text-sm leading-relaxed text-[#a1a1aa]">
              Perillas, modelo, nombre y orden con ACK.
            </p>
          </li>

          <li className="group py-7 lg:border-l lg:border-[#27272e] lg:px-8 lg:py-8 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0">
            <span className="relative inline-block font-mono text-xs text-[#f97316]">
              3. Guardado
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-[#f4f4f5] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-x-100 motion-reduce:transition-none [@media(hover:none)]:hidden"
              />
            </span>
            <p className="mt-4 text-base font-medium text-[#f4f4f5]">COMMIT verificado</p>
            <p className="mt-1.5 max-w-[38ch] text-sm leading-relaxed text-[#a1a1aa]">
              Write bank + COMMIT + relectura del slot.
            </p>
          </li>
        </ol>

        {/* Capabilities: 7/5 split, rules only — no panels, no shadows. */}
        <div className="grid border-t border-[#27272e] lg:grid-cols-12">
          <div className="py-9 lg:col-span-7 lg:border-r lg:border-[#27272e] lg:py-10 lg:pr-10">
            <div className="flex items-center gap-2.5">
              <Radio className="h-4 w-4 shrink-0 text-[#a1a1aa]" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="text-sm font-semibold text-[#f4f4f5] sm:text-base">
                Sincronización bidireccional USB-MIDI
              </h3>
            </div>
            <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-[#a1a1aa]">
              Detecta el MK-300 cada <span className="font-mono text-[#f4f4f5]">1.5 s</span> por ALSA
              sequencer (<span className="font-mono text-[#f4f4f5]">midir</span>), lee los 160 slots sin
              escribir en flash y sigue tus cambios de preset y footswitch en{' '}
              <span className="font-mono text-[#f4f4f5]">~900 ms</span>.
            </p>
          </div>

          <div className="lg:col-span-5 lg:pl-10">
            <div className="border-t border-[#27272e] py-8 lg:border-t-0 lg:pt-10">
              <div className="flex items-center gap-2.5">
                <Sliders className="h-4 w-4 shrink-0 text-[#a1a1aa]" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[#f4f4f5] sm:text-base">
                  Catálogo embebido de 359 modelos
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">
                Nombres reales de perillas y valores por defecto para los 11 bloques, sin depender de
                archivos externos ni conexión a internet.
              </p>
            </div>

            <div className="border-t border-[#27272e] py-8 lg:pb-10">
              <div className="flex items-center gap-2.5">
                <HardDrive className="h-4 w-4 shrink-0 text-[#a1a1aa]" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[#f4f4f5] sm:text-base">
                  Respaldo completo en un clic
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">
                Guarda los 160 presets en{' '}
                <span className="font-mono text-xs text-[#f4f4f5] break-all">~/.local/share/l-efcs/backups</span> con
                manifiesto JSON de nombres. Estrictamente de solo lectura.
              </p>
            </div>
          </div>
        </div>

        {/* Importer: the same table, read as a ruled ledger rather than a card. */}
        <div className="mt-14 border-t border-[#27272e] pt-10 sm:mt-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
            <div className="flex items-start gap-2.5">
              <Download
                className="mt-0.5 h-4 w-4 shrink-0 text-[#f97316]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#f4f4f5] sm:text-xl">
                Importador nativo de capturas NAM A2-Lite e IRs WAV
              </h3>
            </div>
            <span className="shrink-0 font-mono text-xs leading-relaxed text-[#a1a1aa] sm:pt-1 sm:text-right">
              Selector XDG (rfd) · Arrastrar y soltar · Audición previa
            </span>
          </div>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#27272e]">
                  <th
                    scope="col"
                    className="w-[8rem] pr-6 pb-3 font-mono text-[11px] font-medium tracking-[0.14em] text-[#a1a1aa] uppercase"
                  >
                    Pestaña
                  </th>
                  <th
                    scope="col"
                    className="w-[13rem] pr-6 pb-3 font-mono text-[11px] font-medium tracking-[0.14em] text-[#a1a1aa] uppercase"
                  >
                    Formato soportado
                  </th>
                  <th
                    scope="col"
                    className="w-[13rem] pr-6 pb-3 font-mono text-[11px] font-medium tracking-[0.14em] text-[#a1a1aa] uppercase"
                  >
                    Destino en MK-300
                  </th>
                  <th
                    scope="col"
                    className="pb-3 font-mono text-[11px] font-medium tracking-[0.14em] text-[#a1a1aa] uppercase"
                  >
                    Procesamiento
                  </th>
                </tr>
              </thead>
              <tbody>
                {IMPORT_TABLE.map((row) => (
                  <tr key={row.tab} className="border-b border-[#27272e]/70 align-top last:border-b-0">
                    <th scope="row" className="py-5 pr-6 text-left font-normal whitespace-nowrap">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#f4f4f5]">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            row.available ? 'bg-[#f97316]' : 'bg-[#52525b]'
                          }`}
                        />
                        {row.tab}
                        <span className="sr-only">
                          {row.available ? '(disponible)' : '(no disponible)'}
                        </span>
                      </span>
                    </th>
                    <td className="py-5 pr-6 font-mono text-xs leading-relaxed text-[#f4f4f5]">
                      {row.file}
                    </td>
                    <td className="py-5 pr-6 text-xs leading-relaxed font-medium text-[#f4f4f5]">
                      {row.target}
                    </td>
                    <td className="py-5 text-xs leading-relaxed text-[#a1a1aa]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
