/**
 * Decorative SVG placeholder shown when a plant has no photo from any
 * source. A handful of leaf-illustration variants keep a results grid from
 * looking repetitive.
 */

const VARIANTS = [
  // Single rounded leaf
  (fg: string) => (
    <path
      d="M50 15c22 6 35 24 35 42 0 15-13 28-35 28S15 72 15 57c0-18 13-36 35-42Z"
      fill={fg}
    />
  ),
  // Two overlapping leaves
  (fg: string) => (
    <>
      <path d="M38 20c16 3 27 17 27 33 0 12-10 22-27 22s-27-10-27-22c0-16 11-30 27-33Z" fill={fg} opacity={0.55} />
      <path d="M62 28c15 4 23 17 23 30 0 11-9 20-23 20s-23-9-23-20c0-13 8-26 23-30Z" fill={fg} />
    </>
  ),
  // Sprout with stem
  (fg: string) => (
    <>
      <path d="M50 82V46" stroke={fg} strokeWidth={4} strokeLinecap="round" />
      <path d="M50 50c-4-16-18-24-32-24 0 16 12 28 32 24Z" fill={fg} opacity={0.6} />
      <path d="M50 46c4-16 18-24 32-24 0 16-12 28-32 24Z" fill={fg} />
    </>
  ),
];

interface LeafPlaceholderProps {
  seed: string;
  className?: string;
}

export function LeafPlaceholder({ seed, className }: LeafPlaceholderProps) {
  const index = Math.abs(hashString(seed)) % VARIANTS.length;
  const Variant = VARIANTS[index];
  const bgIndex = Math.abs(hashString(seed) >> 3) % 3;
  const backgrounds = ['bg-swamp-800', 'bg-swamp-700', 'bg-moss-700/40'];

  return (
    <div className={`flex items-center justify-center ${backgrounds[bgIndex]} ${className ?? ''}`}>
      <svg viewBox="0 0 100 100" className="w-1/2 h-1/2" aria-hidden="true">
        {Variant('var(--color-fern-300)')}
      </svg>
    </div>
  );
}

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}
