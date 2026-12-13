// src/components/ui/Guilloche.tsx
//
// A banknote-style rosette drawn in code. Guilloche patterns are the fine
// engraved line work on banknotes and cheques, so this is a visual signature
// that belongs to money specifically, not to generic SaaS pages.
//
// HOW IT'S MADE: take an ellipse, copy it many times, and rotate each copy a
// little further than the last. Where the copies overlap, the lines weave into
// a rosette. Two sets with different ellipse heights give the layered look.
// There is no image file, only ~100 <ellipse> elements.
//
// Colour comes from `currentColor`, so the parent sets it with a text colour
// class (for example text-blue-accent) and lowers it with opacity.

interface GuillocheProps {
  className?: string
}

interface Ring {
  count:  number   // how many rotated copies
  ry:     number   // ellipse height: changes how the weave looks
  offset: number   // starting rotation in degrees
}

const RX = 100

const RINGS: Ring[] = [
  { count: 40, ry: 22, offset: 0 },
  { count: 56, ry: 52, offset: 2 },
]

export function Guilloche({ className }: GuillocheProps) {
  return (
    <svg
      viewBox="-110 -110 220 220"
      fill="none"
      stroke="currentColor"
      strokeWidth={0.6}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {RINGS.map((ring) =>
        Array.from({ length: ring.count }, (_, i) => (
          <ellipse
            key={`${ring.ry}-${i}`}
            rx={RX}
            ry={ring.ry}
            transform={`rotate(${ring.offset + (i * 180) / ring.count})`}
            vectorEffect="non-scaling-stroke"
          />
        ))
      )}
    </svg>
  )
}
