import { useRef, useState } from 'react';

interface RotaryKnobProps {
  label: string;
  value: number; // 0..100
  color: string;
  size?: number;
  disabled?: boolean;
  onChange: (value: number) => void;
}

export function RotaryKnob({
  label,
  value,
  color,
  size = 54,
  disabled = false,
  onChange,
}: RotaryKnobProps) {
  const [dragging, setDragging] = useState(false);
  const startYRef = useRef(0);
  const startValRef = useRef(value);

  const clamped = Math.max(0, Math.min(100, value));
  // Sweep from -135 deg to +135 deg (270 deg total)
  const startAngle = -135;
  const endAngle = 135;
  const angle = startAngle + (clamped / 100) * (endAngle - startAngle);

  const radius = 21;
  const cx = 27;
  const cy = 27;

  const polarToCartesian = (deg: number, r: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  };

  const describeArc = (fromDeg: number, toDeg: number, r: number) => {
    const start = polarToCartesian(toDeg, r);
    const end = polarToCartesian(fromDeg, r);
    const largeArc = toDeg - fromDeg <= 180 ? '0' : '1';
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
  };

  const pointerTip = polarToCartesian(angle, 13);
  const pointerBase = polarToCartesian(angle, 4);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startYRef.current = e.clientY;
    startValRef.current = clamped;
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || disabled) return;
    const deltaY = startYRef.current - e.clientY;
    const next = Math.round(Math.max(0, Math.min(100, startValRef.current + deltaY * 0.65)));
    if (next !== clamped) {
      onChange(next);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const step = e.shiftKey ? 10 : 2;
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      onChange(Math.min(100, clamped + step));
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      onChange(Math.max(0, clamped - step));
    }
  };

  return (
    <div className="flex flex-col items-center gap-1.5 select-none">
      <div
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className={`relative flex items-center justify-center rounded-full transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          disabled
            ? 'cursor-not-allowed opacity-45'
            : 'cursor-ns-resize hover:scale-[1.04] active:scale-[0.98]'
        }`}
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 54 54" className="h-full w-full overflow-visible">
          {/* Background track */}
          <path
            d={describeArc(startAngle, endAngle, radius)}
            fill="none"
            stroke="#27272e"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Active arc */}
          {clamped > 0 && (
            <path
              d={describeArc(startAngle, angle, radius)}
              fill="none"
              stroke={color}
              strokeWidth="3"
              strokeLinecap="round"
            />
          )}
          {/* Inner knob body */}
          <circle cx={cx} cy={cy} r="15.5" fill="#141418" stroke="#3a3a44" strokeWidth="1" />
          {/* Pointer line */}
          <line
            x1={pointerBase.x}
            y1={pointerBase.y}
            x2={pointerTip.x}
            y2={pointerTip.y}
            stroke="#f4f4f5"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <span className="text-[11px] font-medium text-[#a1a1aa]">{label}</span>
      <span className="font-mono text-xs tabular-nums text-[#f4f4f5]">{clamped}</span>
    </div>
  );
}
