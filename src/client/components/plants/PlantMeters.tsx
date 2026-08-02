/**
 * Signature illustrative meters — replace generic bar/star ratings.
 * `size="sm"` renders a compact badge version for search cards; `size="lg"`
 * (used later on the plant detail view) renders a larger gauge.
 */

type MeterSize = 'sm' | 'lg';

function DropShape({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
      <path
        d="M12 2c4 5.2 7.5 9.7 7.5 13.5a7.5 7.5 0 1 1-15 0C4.5 11.7 8 7.2 12 2Z"
        fill={filled ? 'var(--color-fern-400)' : 'none'}
        stroke={filled ? 'var(--color-fern-400)' : 'var(--color-parchment-500)'}
        strokeWidth={filled ? 0 : 1.5}
        opacity={filled ? 1 : 0.5}
      />
    </svg>
  );
}

export function WaterDrops({ level, size = 'sm' }: { level: 1 | 2 | 3; size?: MeterSize }) {
  const dim = size === 'sm' ? 'w-3.5 h-3.5' : 'w-6 h-6';
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={`Watering level ${level} of 3`}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={dim}>
          <DropShape filled={n <= level} />
        </span>
      ))}
    </span>
  );
}

export function SunArc({ level, size = 'sm' }: { level: 1 | 2 | 3; size?: MeterSize }) {
  const dim = size === 'sm' ? 'w-8 h-5' : 'w-16 h-10';
  // Position the sun marker along a quarter-arc from shade (left) to full sun (right).
  const positions = {
    1: { x: 6, y: 22 },
    2: { x: 18, y: 8 },
    3: { x: 32, y: 4 },
  } as const;
  const pos = positions[level];

  return (
    <span className={`inline-block ${dim}`} role="img" aria-label={`Light level ${level} of 3`}>
      <svg viewBox="0 0 38 24" className="w-full h-full" aria-hidden="true">
        <path
          d="M2 22c4-14 14-20 34-20"
          fill="none"
          stroke="var(--color-parchment-500)"
          strokeWidth={1.5}
          strokeLinecap="round"
          opacity={0.4}
        />
        <circle cx={pos.x} cy={pos.y} r={size === 'sm' ? 4 : 6} fill="var(--color-moss-400)" />
      </svg>
    </span>
  );
}
