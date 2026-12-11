import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { INITIAL_CHAIN, PRESET_SAMPLES, type EffectBlock } from '../data/lefcs';
import { RotaryKnob } from './RotaryKnob';

/**
 * Reveals the header once as it scrolls into view. The hidden state is only
 * applied after mount, so the copy stays visible if JS never runs. Only
 * transform/opacity transition, and the observer disconnects after one shot.
 */
function useScrollReveal() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.dataset.revealed = '';
      return;
    }

    root.dataset.revealReady = '';

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        root.dataset.revealed = '';
        observer.disconnect();
      },
      { threshold: 0.35, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return rootRef;
}

export function SignalChainPlayground() {
  const [chain, setChain] = useState<EffectBlock[]>(INITIAL_CHAIN);
  const [selectedId, setSelectedId] = useState<string>('amp');
  const [activePresetSlot, setActivePresetSlot] = useState<string>('015');
  const [presetName, setPresetName] = useState<string>('Worship Acordes');
  const [vol, setVol] = useState<number>(60);
  const [bpm, setBpm] = useState<number>(79);
  const [pan, setPan] = useState<number>(0);
  const [dirty, setDirty] = useState<boolean>(false);
  const headerRef = useScrollReveal();

  const selectedIndex = chain.findIndex((b) => b.id === selectedId);
  const selected = chain[selectedIndex] ?? chain[0];

  const loadPreset = (slot: string) => {
    const preset = PRESET_SAMPLES.find((p) => p.slot === slot);
    if (!preset) return;
    setActivePresetSlot(preset.slot);
    setPresetName(preset.name);
    setVol(preset.vol);
    setBpm(preset.bpm);
    setPan(preset.pan);
    setChain(
      INITIAL_CHAIN.map((block) => ({
        ...block,
        enabled: preset.activeBlocks.includes(block.code),
      }))
    );
    setDirty(false);
  };

  const toggleBlock = (id: string) => {
    setChain((prev) =>
      prev.map((block) => (block.id === id ? { ...block, enabled: !block.enabled } : block))
    );
    setDirty(true);
  };

  const updateKnob = (blockId: string, knobIndex: number, nextValue: number) => {
    setChain((prev) =>
      prev.map((block) =>
        block.id === blockId
          ? {
              ...block,
              knobs: block.knobs.map((k, idx) => (idx === knobIndex ? { ...k, value: nextValue } : k)),
            }
          : block
      )
    );
    setDirty(true);
  };

  const updateModel = (blockId: string, model: string) => {
    setChain((prev) =>
      prev.map((block) => (block.id === blockId ? { ...block, model } : block))
    );
    setDirty(true);
  };

  const moveBlock = (direction: -1 | 1) => {
    if (selectedIndex < 0) return;
    const targetIndex = selectedIndex + direction;
    if (targetIndex < 0 || targetIndex >= chain.length) return;
    setChain((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(selectedIndex, 1);
      copy.splice(targetIndex, 0, item);
      return copy;
    });
    setDirty(true);
  };

  const resetAll = () => {
    loadPreset('015');
    setSelectedId('amp');
  };

  return (
    <section id="cadena" className="border-b border-[#27272e] bg-[#0d0d11] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          ref={headerRef}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <h2
              data-reveal
              style={{ '--reveal-delay': '0ms' } as CSSProperties}
              className="text-2xl font-bold text-[#f4f4f5] sm:text-3xl"
            >
              Cadena de señal de 11 bloques en vivo
            </h2>
            <p
              data-reveal
              style={{ '--reveal-delay': '70ms', '--reveal-shift': '8px' } as CSSProperties}
              className="mt-2 max-w-[65ch] text-sm text-[#a1a1aa] sm:text-base"
            >
              Haz clic en un bloque para editar sus perillas, doble clic para activar o poner en bypass, y
              reordena la ruta de señal como en el edit buffer de 448 bytes del MK-300.
            </p>
          </div>

          <div
            data-reveal
            style={{ '--reveal-delay': '140ms', '--reveal-shift': '0px' } as CSSProperties}
            className="flex items-center gap-2"
          >
            {PRESET_SAMPLES.map((preset) => (
              <button
                key={preset.slot}
                type="button"
                onClick={() => loadPreset(preset.slot)}
                className={`rounded-[10px] border px-3 py-1.5 font-mono text-xs transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] ${
                  activePresetSlot === preset.slot
                    ? 'border-[#3b82f6] bg-[#3b82f6]/15 text-[#f4f4f5]'
                    : 'border-[#3a3a44] bg-[#18181b] text-[#a1a1aa] hover:bg-[#232329] hover:text-[#f4f4f5]'
                }`}
              >
                {preset.slot}
              </button>
            ))}
            <button
              type="button"
              onClick={resetAll}
              title="Restaurar estado inicial"
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#3a3a44] bg-[#18181b] px-2.5 py-1.5 text-xs text-[#a1a1aa] transition-[background-color,transform] duration-150 hover:bg-[#232329] hover:text-[#f4f4f5] active:scale-[0.97]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Main L-EFCS Interactive Frame */}
        <div className="mt-8 rounded-2xl border border-[#3a3a44] bg-[#09090b] p-4 sm:p-6">
          {/* Preset Header */}
          <div className="flex flex-col gap-4 rounded-xl border border-[#27272e] bg-[#18181b] p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-14 items-center justify-center rounded-lg border border-[#3a3a44] bg-[#27211d] font-mono text-base font-semibold tabular-nums text-[#f4f4f5]">
                {activePresetSlot}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    aria-label="Nombre del preset"
                    maxLength={20}
                    value={presetName}
                    onChange={(e) => {
                      setPresetName(e.target.value);
                      setDirty(true);
                    }}
                    className="w-48 rounded-md border border-transparent bg-transparent px-1.5 py-0.5 text-lg font-semibold text-[#f4f4f5] transition-colors hover:border-[#3a3a44] focus:border-[#3b82f6] focus:bg-[#09090b] focus:outline-none sm:w-64"
                  />
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${
                      dirty
                        ? 'bg-[#f59e0b]/15 text-[#f59e0b]'
                        : 'bg-[#22c55e]/15 text-[#22c55e]'
                    }`}
                  >
                    {dirty ? 'Edit buffer' : 'Sincronizado'}
                  </span>
                </div>
                <p className="px-1.5 text-xs text-[#a1a1aa]">
                  Renombrado en vivo (20 × write_u8 en 0x00) · Guardar fija en flash
                </p>
              </div>
            </div>

            {/* Global VOL / BPM / PAN */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#27272e] pt-3 lg:border-t-0 lg:pt-0">
              <label className="flex flex-col gap-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-medium text-[#22c55e]">VOL</span>
                  <span className="font-mono tabular-nums text-[#f4f4f5]">{vol}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={vol}
                  onChange={(e) => {
                    setVol(Number(e.target.value));
                    setDirty(true);
                  }}
                  className="h-1.5 w-24 cursor-pointer accent-[#22c55e] sm:w-28"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-medium text-[#f59e0b]">BPM</span>
                  <span className="font-mono tabular-nums text-[#f4f4f5]">{bpm}</span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={240}
                  value={bpm}
                  onChange={(e) => {
                    setBpm(Number(e.target.value));
                    setDirty(true);
                  }}
                  className="h-1.5 w-24 cursor-pointer accent-[#f59e0b] sm:w-28"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-medium text-[#06b6d4]">PAN</span>
                  <span className="font-mono tabular-nums text-[#f4f4f5]">{pan}</span>
                </div>
                <input
                  type="range"
                  min={-50}
                  max={50}
                  value={pan}
                  onChange={(e) => {
                    setPan(Number(e.target.value));
                    setDirty(true);
                  }}
                  className="h-1.5 w-24 cursor-pointer accent-[#06b6d4] sm:w-28"
                />
              </label>
            </div>
          </div>

          {/* 11-Block Signal Chain */}
          <div className="mt-5">
            <div className="mb-2.5 flex items-center justify-between text-xs text-[#a1a1aa]">
              <span className="font-mono uppercase tracking-wider">Cadena de efectos</span>
              <span>clic para editar · doble clic on/off</span>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="flex min-w-max items-center py-2">
                {chain.map((block, idx) => {
                  const isSelected = block.id === selected.id;
                  const widthClass =
                    block.kind === 'amp'
                      ? 'w-[108px]'
                      : block.kind === 'cab'
                        ? 'w-[92px]'
                        : block.kind === 'vol'
                          ? 'w-[66px]'
                          : 'w-[76px]';

                  return (
                    <div key={block.id} className="flex items-center">
                      <button
                        type="button"
                        onClick={() => setSelectedId(block.id)}
                        onDoubleClick={() => toggleBlock(block.id)}
                        className={`group relative flex h-[132px] flex-col justify-between overflow-hidden rounded-[14px] border text-left transition-[transform,background-color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 active:scale-[0.98] ${widthClass} ${
                          isSelected
                            ? 'bg-[#232329]'
                            : 'border-[#3a3a44] bg-[#18181b] hover:bg-[#232329]'
                        }`}
                        style={{
                          borderColor: isSelected ? block.color : undefined,
                          boxShadow: isSelected
                            ? `0 0 0 1px ${block.color}40, 0 8px 20px -8px rgba(0,0,0,0.8)`
                            : '0 6px 14px -6px rgba(0,0,0,0.75)',
                        }}
                      >
                        {/* Coloured header strip */}
                        <div
                          className="flex h-6 w-full items-center justify-center text-[11px] font-bold tracking-wide"
                          style={{
                            backgroundColor: block.enabled ? block.color : `${block.color}30`,
                            color: block.enabled ? '#09090b' : '#a1a1aa',
                          }}
                        >
                          {block.code}
                        </div>

                        {/* Model + Hardware face */}
                        <div className="flex flex-1 flex-col items-center justify-center gap-2 px-1.5">
                          <span className="max-w-full truncate text-[10px] font-medium text-[#f4f4f5]">
                            {block.model}
                          </span>

                          {block.kind === 'cab' ? (
                            <div className="grid grid-cols-2 gap-1.5 opacity-80">
                              {[0, 1, 2, 3].map((s) => (
                                <span
                                  key={s}
                                  className="h-4 w-4 rounded-full border border-[#3a3a44] bg-[#0d0d11]"
                                />
                              ))}
                            </div>
                          ) : block.kind === 'amp' ? (
                            <div className="flex w-full flex-col items-center gap-1.5 px-1">
                              <div className="flex gap-1.5">
                                {[0, 1, 2].map((k) => (
                                  <span
                                    key={k}
                                    className="h-3.5 w-3.5 rounded-full border border-[#52525b] bg-[#0d0d11]"
                                  />
                                ))}
                              </div>
                              <div className="h-5 w-full rounded border border-[#27272e] bg-[#0d0d11] px-1 py-0.5">
                                <div className="h-full w-full bg-[repeating-linear-gradient(0deg,#27272e_0px,#27272e_1px,transparent_1px,transparent_3px)]" />
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1 opacity-85">
                              {block.knobs.slice(0, 3).map((k, kIdx) => (
                                <span
                                  key={kIdx}
                                  className="relative h-3.5 w-3.5 rounded-full border border-[#52525b] bg-[#0d0d11]"
                                >
                                  <span
                                    className="absolute top-0.5 left-1/2 h-1.5 w-[1.5px] -translate-x-1/2 origin-bottom bg-[#f4f4f5]"
                                    style={{
                                      transform: `translateX(-50%) rotate(${-130 + (k.value / 100) * 260}deg)`,
                                    }}
                                  />
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Footswitch LED bar */}
                        <div className="flex h-4 w-full items-center justify-center pb-1.5">
                          <span
                            className="h-1.5 w-6 rounded-full transition-colors duration-150"
                            style={{
                              backgroundColor: block.enabled ? block.color : '#27272e',
                            }}
                          />
                        </div>
                      </button>

                      {/* Patch cable connector between blocks */}
                      {idx < chain.length - 1 && (
                        <svg
                          width="14"
                          height="20"
                          viewBox="0 0 14 20"
                          fill="none"
                          aria-hidden="true"
                          className="shrink-0"
                        >
                          <path
                            d="M 0 10 C 4 10, 4 14, 7 14 C 10 14, 10 10, 14 10"
                            stroke={block.enabled ? block.color : '#3a3a44'}
                            strokeOpacity={block.enabled ? 0.65 : 0.45}
                            strokeWidth="1.75"
                          />
                        </svg>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Selected Block Inspector */}
          <div className="mt-4 rounded-xl border border-[#27272e] bg-[#18181b] p-4 sm:p-5">
            <div className="flex flex-col gap-4 border-b border-[#27272e] pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: selected.color }}
                />
                <span className="text-base font-semibold text-[#f4f4f5]">{selected.code}</span>
                <span className="font-mono text-xs text-[#a1a1aa]">
                  #{String(selectedIndex + 1).padStart(2, '0')}
                </span>

                <button
                  type="button"
                  onClick={() => toggleBlock(selected.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] ${
                    selected.enabled
                      ? 'border-[#f97316]/50 bg-[#f97316]/15 text-[#f4f4f5]'
                      : 'border-[#3a3a44] bg-[#0d0d11] text-[#a1a1aa]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      selected.enabled ? 'bg-[#f97316]' : 'bg-[#52525b]'
                    }`}
                  />
                  {selected.enabled ? 'ACTIVO' : 'BYPASS'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={selectedIndex <= 0}
                    onClick={() => moveBlock(-1)}
                    aria-label="Mover bloque a la izquierda"
                    className="rounded-lg border border-[#3a3a44] bg-[#09090b] p-1.5 text-[#a1a1aa] transition-colors hover:border-[#3b82f6] hover:text-[#f4f4f5] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={selectedIndex >= chain.length - 1}
                    onClick={() => moveBlock(1)}
                    aria-label="Mover bloque a la derecha"
                    className="rounded-lg border border-[#3a3a44] bg-[#09090b] p-1.5 text-[#a1a1aa] transition-colors hover:border-[#3b82f6] hover:text-[#f4f4f5] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <select
                  aria-label="Modelo del bloque"
                  value={selected.model}
                  onChange={(e) => updateModel(selected.id, e.target.value)}
                  className="rounded-[10px] border border-[#3a3a44] bg-[#09090b] px-3 py-1.5 text-xs font-medium text-[#f4f4f5] focus:border-[#3b82f6] focus:outline-none"
                >
                  {selected.models.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-6 sm:gap-8">
              {selected.knobs.map((knob, idx) => (
                <RotaryKnob
                  key={`${selected.id}-${knob.name}`}
                  label={knob.name}
                  value={knob.value}
                  color={selected.color}
                  disabled={!selected.enabled}
                  onChange={(val) => updateKnob(selected.id, idx, val)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
