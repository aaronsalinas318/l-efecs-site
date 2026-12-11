import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';

/**
 * App screenshot preview, its own section below the Hero and the
 * MK-300 X Rust wordmark band.
 *
 * Scroll-linked settle for the preview frame. Only transform/opacity
 * animate, the shell keeps its layout box, and useGSAP scopes + reverts
 * everything. The img reserves its box with width/height, so no CLS.
 */
export function AppPreviewSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const previewFrameRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const frame = previewFrameRef.current;
      if (!frame) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          frame,
          {
            opacity: 0.35,
            y: 32,
            scale: 0.97,
            rotateX: 3,
            transformPerspective: 1200,
            transformOrigin: '50% 100%',
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top 95%',
              end: 'top 50%',
              scrub: 0.45,
            },
          }
        );
      });

      // Fonts change the height of the sections above, which would offset
      // the cached start/end of the trigger. Recompute once they load.
      let alive = true;
      document.fonts?.ready.then(() => {
        if (alive) ScrollTrigger.refresh();
      });

      return () => {
        alive = false;
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="captura" className="relative border-b border-[#27272e] bg-[#09090b]">
      <h2 className="sr-only">Interfaz de L-EFCS en Linux</h2>
      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pb-24">
        <div
          ref={previewFrameRef}
          className="overflow-hidden rounded-2xl border border-[#3a3a44] bg-[#0d0d11] shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85)]"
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
            width={1920}
            height={1200}
            alt="Interfaz gráfica de L-EFCS mostrando la cadena de 11 bloques, lista de 160 presets y perillas del amplificador"
            className="block h-auto w-full select-none"
          />
        </div>
      </div>
    </section>
  );
}
