// src/components/sections/ComparisonTable.tsx
//
// Moniq vs traditional banking. The fee calculator comes first (you play with
// it), then the table gives the full comparison.
//
// All figures here are illustrative placeholders for a concept project. They do
// not describe any specific bank, and the footnote says so.

import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { Section } from '@/components/layout/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { FeeCalculator } from '@/components/sections/FeeCalculator'
import { cn } from '@/utils/cn'

// ─── Comparison Data ──────────────────────────────────────────────────────────

type CellValue =
  | { type: 'check' }
  | { type: 'cross' }
  | { type: 'highlight'; value: string }
  | { type: 'muted'; value: string }

interface ComparisonRow {
  feature: string
  moniq:   CellValue
  trad:    CellValue
}

const rows: ComparisonRow[] = [
  { feature: 'Transfer fees',          moniq: { type: 'highlight', value: '₦0 always' },         trad: { type: 'muted', value: '₦52.50 per transfer' } },
  { feature: 'Account opening',        moniq: { type: 'highlight', value: '2 minutes online' },  trad: { type: 'muted', value: '1–3 weeks in-branch' } },
  { feature: 'Transfer speed',         moniq: { type: 'highlight', value: 'Instant, 24/7' },     trad: { type: 'muted', value: '24–48 hrs weekdays' } },
  { feature: 'Weekend banking',        moniq: { type: 'check' },                                  trad: { type: 'cross' } },
  { feature: 'Savings interest',       moniq: { type: 'highlight', value: 'Up to 12% p.a.' },    trad: { type: 'muted', value: '3–5% p.a.' } },
  { feature: 'Monthly maintenance fee', moniq: { type: 'highlight', value: '₦0' },               trad: { type: 'muted', value: '₦50–₦200/month' } },
  { feature: 'Bill payments',          moniq: { type: 'check' },                                  trad: { type: 'check' } },
  { feature: 'Spend analytics',        moniq: { type: 'check' },                                  trad: { type: 'cross' } },
  { feature: 'Virtual USD card',       moniq: { type: 'check' },                                  trad: { type: 'cross' } },
  { feature: 'Customer support',       moniq: { type: 'highlight', value: 'Chat · Call · 24/7' }, trad: { type: 'muted', value: 'Branch only' } },
]

// ─── Cell Renderer ────────────────────────────────────────────────────────────

function Cell({ value, isMoniq }: { value: CellValue; isMoniq: boolean }) {
  switch (value.type) {
    case 'check':
      return (
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-mint-light">
          <Check size={13} className="text-mint" aria-label="Yes" />
        </div>
      )
    case 'cross':
      return (
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange/8">
          <X size={13} className="text-orange" aria-label="No" />
        </div>
      )
    case 'highlight':
      return (
        <span className={cn('font-body text-sm font-bold', isMoniq ? 'text-blue-accent' : 'text-mint')}>
          {value.value}
        </span>
      )
    case 'muted':
      return <span className="font-body text-sm text-navy-400">{value.value}</span>
  }
}

// ─── Section Shell ────────────────────────────────────────────────────────────

export function ComparisonTable() {
  return (
    <Section id="compare" className="bg-white">
      <SectionHeader
        index="03"
        label="The difference"
        title={
          <>
            Why Nigerians are{' '}
            <span className="text-blue-accent">switching to Moniq</span>
          </>
        }
        description="Traditional banking was built for a different era. See what that costs you, then compare the rest."
        className="mb-12"
      />

      <FeeCalculator />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="mx-auto max-w-3xl"
      >
        {/* Column headers */}
        <div className="mb-3 grid grid-cols-3 gap-0 px-4">
          <div />
          <div className="flex justify-center">
            <div className="rounded-xl bg-blue-accent px-4 py-2 shadow-[0_2px_12px_rgba(0,82,255,0.25)]">
              <span className="font-display text-sm font-bold tracking-tight text-white">Moniq</span>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="rounded-xl border border-navy-100 bg-bg-subtle px-4 py-2">
              <span className="font-body text-sm font-semibold text-navy-400">Traditional Banks</span>
            </div>
          </div>
        </div>

        {/* Rows */}
        <div className="overflow-hidden rounded-2xl border border-navy-100">
          {rows.map((row, i) => (
            <div
              key={row.feature}
              className={cn(
                'grid grid-cols-3 items-center gap-0 px-4 py-4',
                i % 2 === 0 ? 'bg-white' : 'bg-bg-subtle/60',
                i < rows.length - 1 && 'border-b border-navy-100'
              )}
            >
              <span className="pr-4 font-body text-sm font-semibold text-navy">{row.feature}</span>
              <div className="flex justify-center">
                <Cell value={row.moniq} isMoniq />
              </div>
              <div className="flex justify-center">
                <Cell value={row.trad} isMoniq={false} />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-center font-body text-xs text-navy-400">
          * Illustrative figures for a concept project. They do not describe any specific bank.
        </p>
      </motion.div>
    </Section>
  )
}
