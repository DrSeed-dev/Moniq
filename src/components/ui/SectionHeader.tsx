// src/components/ui/SectionHeader.tsx
//
// One header for every section, replacing the pill-with-a-dot label that was
// copy-pasted into six files.
//
// WHY THIS EXISTS (two reasons):
//   1. DRY: six copies of the same markup meant six places to edit. Now it is one.
//   2. Design: a small numbered label ("03 / Compare") reads like an editorial
//      index, and no longer looks like the default pill badge every template uses.
//
// The title is a ReactNode so each section can emphasise a phrase with a
// <span className="text-blue-accent"> without this component knowing about it.

import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface SectionHeaderProps {
  index:        string            // "01", "02" ...
  label:        string
  title:        React.ReactNode
  description?: React.ReactNode
  align?:       'center' | 'left'
  className?:   string
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  align = 'center',
  className,
}: SectionHeaderProps) {
  const isCenter = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn('max-w-2xl', isCenter && 'mx-auto text-center', className)}
    >
      <div className={cn('mb-5 flex items-center gap-3', isCenter && 'justify-center')}>
        <span className="font-mono text-xs font-medium tracking-widest text-blue-accent">
          {index}
        </span>
        <span className="h-px w-8 bg-navy-200" aria-hidden="true" />
        <span className="font-mono text-xs font-medium uppercase tracking-widest text-navy-400">
          {label}
        </span>
      </div>

      <h2 className="mb-4 font-display text-4xl font-extrabold tracking-tight text-navy md:text-5xl">
        {title}
      </h2>

      {description && (
        <div className="font-body text-lg leading-relaxed text-navy-400">{description}</div>
      )}
    </motion.div>
  )
}
