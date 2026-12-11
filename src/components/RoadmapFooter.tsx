import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { ROADMAP_ITEMS } from '../data/lefcs';

/**
 * Roadmap: a ruled list that hands focus down as you scroll.
 *
 * Visual language matches the rest of the page — flat #0d0d11 ground,
 * hairline dividers, one orange accent, no card wrapper. Each row is a
 * ScrollTriggered focus timeline: it dims and sits slightly back at the
 * edges of the viewport, reaches full contrast and scale at its center,
 * and steps back as it leaves, so exactly one row reads as "front" at a
 * time. Only transform/opacity animate (composited); z-index is set from
 * the trigger's progress so the scaled row stacks above its neighbours,
 * and the whole thing is scoped + reverted by useGSAP.
 *
 * Under prefers-reduced-motion nothing is created: rows stay at full
 * contrast, no scroll-linked motion, no indicators.
 */

const TECH_TERMS = /(CC 21–36|\.am3data|\.am4data|A2-Full|A2-Lite|MK-300|Linux|Windows)/g;

/** Technical terms keep the mono face without splitting the dataset. */
function withTechTerms(text: string, monoClass: string) {
  return text.split(TECH_TERMS).map((part, index) =>
    index % 2 === 1 ? (
      <span key={`${part}-${index}`} className={monoClass}>
        {part}
      </span>
    ) : (
      part
    )
  );
}

const STATUS_STYLES: Record<string, { chip: string; dot: string }> = {
  'En progreso': { chip: 'border-[#f97316]/35 text-[#f97316]', dot: 'bg-[#f97316]' },
  Investigación: { chip: 'border-[#3a3a44] text-[#d4d4d8]', dot: 'bg-[#d4d4d8]' },
  Planeado: { chip: 'border-[#27272e] text-[#a1a1aa]', dot: 'bg-[#52525b]' },
};

function StatusBadge({ status }: { status: string }) {
  const tone = STATUS_STYLES[status] ?? STATUS_STYLES.Planeado;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[11px] whitespace-nowrap ${tone.chip}`}
    >
      <span aria-hidden="true" className={`h-1 w-1 shrink-0 rounded-full ${tone.dot}`} />
      {status}
    </span>
  );
}

export function RoadmapFooter() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const rows = gsap.utils.toArray<HTMLElement>('[data-roadmap-row]', section);
      if (!rows.length) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        rows.forEach((row) => {
          const indicator = row.querySelector<HTMLElement>('[data-roadmap-indicator]');

          const timeline = gsap.timeline({
            defaults: { ease: 'power2.out' },
            scrollTrigger: {
              trigger: row,
              // From entering the lower third to leaving the upper third:
              // the row peaks exactly while it crosses the reading zone.
              start: 'top 88%',
              end: 'bottom 12%',
              scrub: 0.55,
              onUpdate: (self) => {
                const front = self.progress > 0.2 && self.progress < 0.8;
                row.style.zIndex = front ? '2' : '1';
              },
            },
          });

          timeline
            .fromTo(
              row,
              { opacity: 0.6, scale: 0.99 },
              { opacity: 1, scale: 1, duration: 0.5 }
            )
            .fromTo(
              indicator,
              { scaleY: 0 },
              { scaleY: 1, duration: 0.5, transformOrigin: '50% 0%' },
              0
            )
            .to(row, { opacity: 0.6, scale: 0.99, ease: 'power2.in', duration: 0.5 })
            .to(
              indicator,
              { scaleY: 0.3, ease: 'power2.in', duration: 0.5, transformOrigin: '50% 0%' },
              '<'
            );
        });

        // Late font swaps change row heights and invalidate cached starts.
        let alive = true;
        document.fonts?.ready.then(() => {
          if (alive) ScrollTrigger.refresh();
        });
        return () => {
          alive = false;
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <>
      <section ref={sectionRef} id="roadmap" className="border-b border-[#27272e] bg-[#0d0d11] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Header: same 7/5 split as the feature band, rule instead of a box. */}
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <h2 className="text-[1.75rem] leading-[1.12] font-bold tracking-[-0.03em] text-[#f4f4f5] sm:text-3xl lg:col-span-7 lg:text-[2.5rem]">
              Roadmap del proyecto
            </h2>
            <p className="max-w-[52ch] text-sm leading-relaxed text-[#a1a1aa] sm:text-base lg:col-span-5 lg:border-l lg:border-[#27272e] lg:pl-8">
              L-EFCS ya es funcional como MVP diario. Estas son las siguientes áreas de desarrollo
              activo.
            </p>
          </div>

          {/* Ruled list: no outer card, each row owns its own focus state. */}
          <div className="mt-14 border-t border-[#27272e] sm:mt-16">
            {ROADMAP_ITEMS.map((item) => (
              <div
                key={item.title}
                data-roadmap-row
                className="relative grid gap-3 border-b border-[#27272e] py-8 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-10 lg:py-9"
              >
                <span
                  data-roadmap-indicator
                  aria-hidden="true"
                  className="absolute top-8 bottom-8 left-0 w-px origin-top scale-y-0 bg-[#f97316] lg:top-9 lg:bottom-9"
                />

                <div className="pl-5 sm:pl-6">
                  <h3 className="text-base font-semibold tracking-[-0.015em] text-[#f4f4f5] sm:text-lg">
                    {withTechTerms(
                      item.title,
                      'font-mono text-[0.92em] font-medium tracking-normal text-[#f4f4f5]'
                    )}
                  </h3>
                  <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-[#a1a1aa]">
                    {withTechTerms(item.detail, 'font-mono text-[0.94em] text-[#e4e4e7]')}
                  </p>
                </div>

                <div className="pl-5 sm:pl-0 sm:pt-0.5">
                  <StatusBadge status={item.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#09090b] py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 text-xs text-[#a1a1aa] sm:flex-row sm:items-center sm:px-6">
          <div className="space-y-1">
            <p className="font-medium text-[#f4f4f5]">
              L-EFCS · Editor nativo para Linux del M-VAVE MK-300
            </p>
            <p>
              Licencia MIT · Desarrollado por Aaron Salinas · Protocolo y catálogo derivados de{' '}
              <span className="font-mono text-[#f4f4f5]">jpfaria/mvave</span> (MIT).
            </p>
          </div>
          <p className="max-w-md sm:text-right">
            M-VAVE, MK-300 y M-EFCS son marcas de sus respectivos dueños. Proyecto independiente sin
            afiliación ni respaldo de M-VAVE.
          </p>
        </div>
      </footer>
    </>
  );
}
