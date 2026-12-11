import GradientASCII from './GradientASCII';

/**
 * The one atmospheric field for the 100svh top stage (fixed navbar + hero).
 *
 * Fills the first viewport behind the fixed navbar and the bottom-anchored
 * hero copy, fading out at the stage's bottom edge into the flat #09090b
 * ground the preview window sits on below the fold. Scrims: a nav-band shade
 * under the transparent navbar, a left scrim over just the copy zone at the
 * bottom (field stays alive in the upper screen), and a bottom band so the
 * CTA row keeps effortless contrast. Purely decorative: pointer-events-none
 * and aria-hidden everywhere, no interactive surface.
 */
export function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-svh min-h-[36rem] overflow-hidden"
      style={{
        maskImage: 'linear-gradient(to bottom, black 0%, black 84%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 84%, transparent 100%)',
      }}
    >
      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(249,115,22,0.12),transparent)]" />

      <GradientASCII
        colors={['#9a3412', '#ea580c', '#f97316', '#f4f4f5']}
        characters=" L-EFCS"
        shape="horizon"
        cellSize={16}
        density={0.42}
        glyphOpacity={0.5}
        gradientOpacity={0.34}
        glow={0.4}
        flicker={0.12}
        softness={0.8}
        flow={0.55}
        speed={0.55}
        grain={0.04}
        scale={1.35}
        dpr={1.5}
        fontFamily="'JetBrains Mono', ui-monospace, monospace"
        lightMode={false}
        intro
        mouseInteraction
        clickEffect="wave"
      />

      {/* Nav band: keeps links crisp over the brighter glyph field. */}
      <div className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,rgba(9,9,11,0.55),transparent)]" />

      {/* Copy zone: darkens only the bottom-anchored block, fading upward so
          the upper field stays open. */}
      <div className="absolute inset-x-0 bottom-0 h-[26rem] bg-[linear-gradient(100deg,rgba(9,9,11,0.92)_0%,rgba(9,9,11,0.55)_50%,transparent_85%)] [mask-image:linear-gradient(to_bottom,transparent,black_45%)]" />

      {/* Bottom band: CTA row sits on darkened glyphs. */}
      <div className="absolute inset-x-0 bottom-0 h-[16rem] bg-[linear-gradient(to_top,rgba(9,9,11,0.6),transparent)]" />
    </div>
  );
}
