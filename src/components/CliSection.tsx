import { Check, Copy, Terminal } from 'lucide-react';
import { useState } from 'react';
import { CLI_TABS } from '../data/lefcs';

export function CliSection() {
  const [activeTab, setActiveTab] = useState<string>(CLI_TABS[0].id);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const currentTab = CLI_TABS.find((t) => t.id === activeTab) ?? CLI_TABS[0];

  const handleCopy = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      window.setTimeout(() => {
        setCopiedCmd((prev) => (prev === cmd ? null : prev));
      }, 1500);
    } catch {
      // Clipboard API unavailable in non-secure contexts
    }
  };

  return (
    <section id="cli" className="border-b border-[#27272e] bg-[#09090b] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#f4f4f5] sm:text-3xl">
              Uso desde terminal y diagnóstico
            </h2>
            <p className="mt-2 max-w-[65ch] text-sm text-[#a1a1aa] sm:text-base">
              Conecta el MK-300 por USB con M-EFCS cerrado (puerto{' '}
              <span className="font-mono text-[#f4f4f5]">MK300 MIDI 1</span> o{' '}
              <span className="font-mono text-[#f4f4f5]">USB Composite Device</span>).
            </p>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#3a3a44] bg-[#0d0d11]">
          {/* Tab header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272e] bg-[#18181b] px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Comandos CLI">
              {CLI_TABS.map((tab) => {
                const isActive = tab.id === currentTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] ${
                      isActive
                        ? 'bg-[#232329] text-[#f4f4f5]'
                        : 'text-[#a1a1aa] hover:bg-[#232329]/50 hover:text-[#f4f4f5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span className="hidden items-center gap-1.5 font-mono text-xs text-[#a1a1aa] sm:inline-flex">
              <Terminal className="h-3.5 w-3.5" />
              sh
            </span>
          </div>

          {/* Commands */}
          <div className="divide-y divide-[#27272e]/70 p-2 sm:p-4">
            {currentTab.commands.map((item) => {
              const copied = copiedCmd === item.cmd;
              return (
                <div
                  key={item.cmd}
                  className="flex flex-col justify-between gap-2 rounded-xl px-3 py-3 transition-colors hover:bg-[#18181b]/60 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <code className="block overflow-x-auto font-mono text-xs text-[#f4f4f5] sm:text-sm">
                      <span className="mr-2 select-none text-[#3b82f6]">$</span>
                      {item.cmd}
                    </code>
                    <p className="mt-1 text-xs text-[#a1a1aa]">{item.comment}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.cmd)}
                    aria-label={`Copiar comando: ${item.cmd}`}
                    className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg border border-[#3a3a44] bg-[#18181b] px-2.5 py-1.5 font-mono text-xs text-[#a1a1aa] transition-[border-color,color,transform] duration-150 hover:border-[#3b82f6] hover:text-[#f4f4f5] active:scale-[0.97]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#22c55e]" />
                        <span className="text-[#22c55e]">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
