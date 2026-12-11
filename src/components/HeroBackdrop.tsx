import GradientASCII from './GradientASCII';

/**
 * The one atmospheric field for the top stage (navbar + hero).
 *
 * Brighter up top behind the navbar, dimmed behind the headline column by the
 * left scrim (keeping copy contrast effortless), and masked out before the app
 * preview so the screenshot sits on the flat #09090b ground. Purely decorative:
 * pointer-events-none and aria-hidden everywhere, no interactive surface.
 */
export function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[42rem] overflow-hidden sm:h-[46rem]"
      style={{
        maskImage: 'linear-gradient(to bottom, black 0%, black 42%, transparent 78%)',
        WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 42%, transparent 78%)',
      }}
    >
      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(59,130,246,0.12),transparent)]" />

      <GradientASCII
        colors={['#2563eb', '#3b82f6', '#8b5cf6', '#f4f4f5']}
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

      {/* Headline column: field stays alive to the right, dark behind the copy. */}
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(9,9,11,0.92)_0%,rgba(9,9,11,0.55)_50%,transparent_85%)]" />
    </div>
  );
}
