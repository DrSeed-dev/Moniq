// src/components/ui/AnimatedNumber.tsx
//
// A number that glides to its new value instead of jumping.
//
// HOW IT WORKS: a "motion value" is Framer Motion's way of holding a value
// that changes over time WITHOUT re-rendering React on every frame.
//   useSpring     -> a motion value that eases toward whatever you set it to
//   useTransform  -> turns that number into text (our formatted naira string)
// Rendering a motion value inside <motion.span> updates the DOM directly.
//
// In plain JS you would write a requestAnimationFrame loop and set
// element.textContent on every frame. This does the same job for you.
//
// If the visitor has "reduce motion" switched on in their OS, we skip the
// glide and jump straight to the value.

import { useEffect } from 'react'
import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion'

interface AnimatedNumberProps {
  value:      number
  format:     (n: number) => string
  className?: string
}

export function AnimatedNumber({ value, format, className }: AnimatedNumberProps) {
  const prefersReducedMotion = useReducedMotion()
  const spring = useSpring(value, { stiffness: 140, damping: 26 })
  const text   = useTransform(spring, (latest) => format(Math.round(latest)))

  useEffect(() => {
    if (prefersReducedMotion) spring.jump(value)
    else spring.set(value)
  }, [value, prefersReducedMotion, spring])

  return <motion.span className={className}>{text}</motion.span>
}
