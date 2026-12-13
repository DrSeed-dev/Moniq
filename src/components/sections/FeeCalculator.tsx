// src/components/sections/FeeCalculator.tsx
//
// "How much do you pay in transfer fees?" Drag the slider and the yearly cost
// at a typical bank updates, while Moniq stays at zero.
//
// WHAT IT TEACHES
//   One piece of state (`transfers`) drives everything on screen: the label,
//   the two big numbers, both bars and the filled part of the slider. Nothing
//   else is stored. All of it is calculated from that single number each render.
//
//   In plain JS this is an input event listener that updates four different
//   elements by hand. In React you change one value and describe the screen.
//
// The slider is a native <input type="range">, so keyboard and screen reader
// support come free. We only style it (see .range-moniq in index.css).
//
// ILLUSTRATIVE: the per-transfer fee is a placeholder, not a measured figure.

import { useId, useState, type CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { AnimatedNumber } from '@/components/ui/AnimatedNumber'
import { TYPICAL_BANK_FEE } from '@/constants/fees'
import { formatNaira, formatNairaExact } from '@/utils/format'

const MIN_TRANSFERS = 1
const MAX_TRANSFERS = 60

export function FeeCalculator() {
  const sliderId = useId()
  const [transfers, setTransfers] = useState(12)

  // Everything below is derived from `transfers`.
  const yearlyFees = Math.round(transfers * 12 * TYPICAL_BANK_FEE)
  const maxYearly  = Math.round(MAX_TRANSFERS * 12 * TYPICAL_BANK_FEE)
  const sliderFill = ((transfers - MIN_TRANSFERS) / (MAX_TRANSFERS - MIN_TRANSFERS)) * 100
  const barWidth   = (yearlyFees / maxYearly) * 100

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="mx-auto mb-10 max-w-3xl rounded-3xl border border-navy-100 bg-white p-6 shadow-card md:p-8"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_1.1fr] md:gap-10">

        {/* Left: the control */}
        <div>
          <h3 className="mb-1 font-display text-xl font-bold text-navy">What do transfer fees cost you?</h3>
          <p className="mb-6 font-body text-sm text-navy-400">
            Drag to match how often you send money each month.
          </p>

          <div className="mb-3 flex items-baseline justify-between">
            <label htmlFor={sliderId} className="font-body text-sm font-semibold text-navy-500">
              Transfers per month
            </label>
            <output htmlFor={sliderId} className="font-mono text-2xl font-bold tracking-tight text-navy">
              {transfers}
            </output>
          </div>

          <input
            id={sliderId}
            type="range"
            min={MIN_TRANSFERS}
            max={MAX_TRANSFERS}
            step={1}
            value={transfers}
            onChange={(e) => setTransfers(Number(e.target.value))}
            aria-valuetext={`${transfers} transfers per month`}
            className="range-moniq w-full"
            style={{ '--fill': `${sliderFill}%` } as CSSProperties}
          />
          <div className="mt-2 flex justify-between font-mono text-xs text-navy-300">
            <span>{MIN_TRANSFERS}</span>
            <span>{MAX_TRANSFERS}</span>
          </div>
        </div>

        {/* Right: the result */}
        <div className="flex flex-col justify-center gap-5">
          <div>
            <div className="mb-1.5 flex items-baseline justify-between">
              <span className="font-body text-sm text-navy-400">Typical bank, per year</span>
              <AnimatedNumber
                value={yearlyFees}
                format={formatNaira}
                className="font-mono text-lg font-bold text-orange"
              />
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-navy-100">
              <motion.div
                animate={{ width: `${barWidth}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="h-full rounded-full bg-orange"
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-baseline justify-between">
              <span className="font-body text-sm text-navy-400">Moniq, per year</span>
              <span className="font-mono text-lg font-bold text-mint">{formatNaira(0)}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-navy-100" />
          </div>

          <div className="border-t border-navy-100 pt-5">
            <p className="font-body text-sm text-navy-400">You keep</p>
            <AnimatedNumber
              value={yearlyFees}
              format={formatNaira}
              className="font-mono text-4xl font-bold tracking-tight text-blue-accent"
            />
            <p className="mt-1 font-body text-xs text-navy-400">
              Illustrative: assumes a typical fee of {formatNairaExact(TYPICAL_BANK_FEE)} per transfer.
            </p>
          </div>
        </div>

      </div>
    </motion.div>
  )
}
