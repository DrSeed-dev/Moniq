// src/hooks/useActiveSection.ts
//
// Tells you which page section is currently in the middle of the screen.
// The Navbar uses it to highlight the link for the section you are reading
// (a "scroll-spy").
//
// HOW IT WORKS: IntersectionObserver is a browser API that calls you back
// when an element enters or leaves a region of the screen. It is the same API
// that powers Framer Motion's useInView and whileInView.
//
// We shrink the region the observer watches to a thin band across the middle
// of the viewport (rootMargin). A section only counts as "active" while it
// crosses that band, so exactly one section is active at a time.
//
// If you are between sections that are not in the list (for example the Stats
// section), nothing is active and the hook returns null.

import { useEffect, useState } from 'react'

export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)

  // A string key keeps the effect from re-running when the caller passes a new
  // array with the same contents.
  const key = ids.join('|')

  useEffect(() => {
    const watched = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (watched.length === 0) return

    const visible = new Set<string>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        // Keep the page order when more than one is visible at once.
        const current = watched.find((el) => visible.has(el.id))
        setActive(current ? current.id : null)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )

    watched.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key])

  return active
}
