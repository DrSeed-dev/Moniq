// src/components/sections/FAQSection.tsx
// Data imported from src/data/faqs.ts — component only handles rendering.

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Section } from '@/components/layout/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { useToast } from '@/components/ui/Toast'
import { faqs } from '@/data/faqs'
import type { FAQItem } from '@/data/faqs'

function FAQItemCard({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item:     FAQItem
  index:    number
  isOpen:   boolean
  onToggle: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.05 }}
      className={cn(
        'border rounded-2xl overflow-hidden transition-colors duration-200',
        isOpen
          ? 'border-blue-mid bg-blue-light/30'
          : 'border-navy-100 bg-white hover:border-navy-200'
      )}
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className={cn(
          'font-display font-semibold text-base leading-snug transition-colors duration-200',
          isOpen ? 'text-blue-accent' : 'text-navy'
        )}>
          {item.q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className={cn(
            'flex-shrink-0 transition-colors duration-200',
            isOpen ? 'text-blue-accent' : 'text-navy-300'
          )}
        >
          <ChevronDown size={18} aria-hidden="true" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0    }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{   height: 0, opacity: 0    }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div className="px-6 pb-5 pt-0">
              <div className="h-px bg-blue-mid/40 mb-4" />
              <p className="text-navy-400 font-body text-base leading-relaxed">
                {item.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const { showToast } = useToast()

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <Section id="faq" className="bg-bg-subtle">
      <SectionHeader
        index="08"
        label="FAQ"
        title={
          <>
            Questions we <span className="text-blue-accent">always get asked</span>
          </>
        }
        description={
          <>
            Can't find your answer?{' '}
            <button
              type="button"
              onClick={() => showToast('Support opens at launch')}
              className="cursor-pointer font-semibold text-blue-accent hover:underline"
            >
              Talk to us directly.
            </button>
          </>
        }
        className="mb-12"
      />

      <div className="max-w-3xl mx-auto flex flex-col gap-3">
        {faqs.map((item, i) => (
          <FAQItemCard
            key={i}
            item={item}
            index={i}
            isOpen={openIndex === i}
            onToggle={() => toggle(i)}
          />
        ))}
      </div>
    </Section>
  )
}
