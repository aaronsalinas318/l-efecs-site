import { Check, Download, HardDrive, Radio, Sliders, X } from 'lucide-react';
import { IMPORT_TABLE } from '../data/lefcs';

export function FeaturesSection() {
  return (
    <section id="funciones" className="border-b border-[#27272e] bg-[#09090b] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-[#f4f4f5] sm:text-3xl">
            Control completo del MK-300 sin abrir Windows
          </h2>
          <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
            Cada operación está diseñada para respetar la memoria flash del pedal: lectura segura al
            conectar, edición en buffer volátil y verificación tras cada guardado.
          </p>
        </div>

        {/* Asymmetric two-column layout */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Primary flow block (7 cols) */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#27272e] bg-[#18181b] p-6 lg:col-span-7">
            <div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#f4f4f5]">
                <Radio className="h-4 w-4 text-[#22c55e]" />
                <span>Sincronización bidireccional USB-MIDI</span>
              </div>
              <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-[#a1a1aa]">
                Detecta el MK-300 cada <span className="font-mono text-[#f4f4f5]">1.5 s</span> por ALSA
                sequencer (<span className="font-mono text-[#f4f4f5]">midir</span>), lee los 160 slots sin
                escribir en flash y sigue tus cambios de preset y footswitch en{' '}
                <span className="font-mono text-[#f4f4f5]">~900 ms</span>.
              </p>
            </div>

            {/* Clean horizontal signal pipeline diagram */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#27272e] pt-6 sm:grid-cols-3">
              <div className="rounded-xl border border-[#27272e] bg-[#0d0d11] p-3.5">
                <span className="font-mono text-xs text-[#22c55e]">1. Conexión</span>
                <p className="mt-1 text-sm font-medium text-[#f4f4f5]">Lectura de banco</p>
                <p className="mt-1 text-xs text-[#a1a1aa]">
                  160 slots reales + firmware <span className="font-mono">v76</span>.
                </p>
              </div>
              <div className="rounded-xl border border-[#27272e] bg-[#0d0d11] p-3.5">
                <span className="font-mono text-xs text-[#f97316]">2. Edición</span>
                <p className="mt-1 text-sm font-medium text-[#f4f4f5]">Edit buffer 448 B</p>
                <p className="mt-1 text-xs text-[#a1a1aa]">
                  Perillas, modelo, nombre y orden con ACK.
                </p>
              </div>
              <div className="rounded-xl border border-[#27272e] bg-[#0d0d11] p-3.5">
                <span className="font-mono text-xs text-[#3b82f6]">3. Guardado</span>
                <p className="mt-1 text-sm font-medium text-[#f4f4f5]">COMMIT verificado</p>
                <p className="mt-1 text-xs text-[#a1a1aa]">
                  Write bank + COMMIT + relectura del slot.
                </p>
              </div>
            </div>
          </div>

          {/* Secondary stacked specs (5 cols) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#27272e] bg-[#18181b] p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#f4f4f5]">
                <Sliders className="h-4 w-4 text-[#f97316]" />
                <span>Catálogo embebido de 359 modelos</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Nombres reales de perillas y valores por defecto para los 11 bloques, sin depender de
                archivos externos ni conexión a internet.
              </p>
            </div>

            <div className="rounded-2xl border border-[#27272e] bg-[#18181b] p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#f4f4f5]">
                <HardDrive className="h-4 w-4 text-[#06b6d4]" />
                <span>Respaldo completo en un clic</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                Guarda los 160 presets en{' '}
                <span className="font-mono text-xs text-[#f4f4f5]">~/.local/share/l-efcs/backups</span> con
                manifiesto JSON de nombres. Estrictamente de solo lectura.
              </p>
            </div>
          </div>
        </div>

        {/* NAM A2-Lite & IR WAV Importer Table */}
        <div className="mt-10 rounded-2xl border border-[#27272e] bg-[#18181b] p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <Download className="h-4 w-4 text-[#3b82f6]" />
              <h3 className="text-lg font-semibold text-[#f4f4f5]">
                Importador nativo de capturas NAM A2-Lite e IRs WAV
              </h3>
            </div>
            <span className="font-mono text-xs text-[#a1a1aa]">
              Selector XDG (rfd) · Arrastrar y soltar · Audición previa
            </span>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#27272e] text-xs font-medium text-[#a1a1aa]">
                  <th className="py-2.5 pr-4">Pestaña</th>
                  <th className="py-2.5 pr-4">Formato soportado</th>
                  <th className="py-2.5 pr-4">Destino en MK-300</th>
                  <th className="py-2.5">Procesamiento</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272e]">
                {IMPORT_TABLE.map((row) => (
                  <tr key={row.tab} className="align-top">
                    <td className="py-3.5 pr-4">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#3a3a44] bg-[#0d0d11] px-2 py-0.5 font-mono text-xs font-semibold text-[#f4f4f5]">
                        {row.available ? (
                          <Check className="h-3 w-3 text-[#22c55e]" />
                        ) : (
                          <X className="h-3 w-3 text-[#a1a1aa]" />
                        )}
                        {row.tab}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-xs text-[#f4f4f5]">{row.file}</td>
                    <td className="py-3.5 pr-4 text-xs font-medium text-[#f4f4f5]">{row.target}</td>
                    <td className="py-3.5 text-xs leading-relaxed text-[#a1a1aa]">{row.note}</td>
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
