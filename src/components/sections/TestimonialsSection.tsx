// src/components/sections/TestimonialsSection.tsx
// Data imported from src/data/testimonials.ts — component only handles rendering.

import { motion } from 'framer-motion'
import { MapPin, Star } from 'lucide-react'
import { Section } from '@/components/layout/Section'
import { cn } from '@/utils/cn'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { testimonials } from '@/data/testimonials'
import type { Testimonial } from '@/data/testimonials'

function StarRating() {
  return (
    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} fill="#0052FF" stroke="none" aria-hidden="true" />
      ))}
    </div>
  )
}

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, ease: 'easeOut', delay: index * 0.08 }}
      className="bg-white rounded-2xl border border-navy-100 shadow-card hover:shadow-card-hover hover:border-navy-200 transition-all duration-300 p-6 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <StarRating />
        <span className="text-[11px] font-semibold font-body text-navy-400 bg-bg-subtle px-2.5 py-1 rounded-full border border-navy-100">
          {testimonial.feature}
        </span>
      </div>

      <blockquote className="text-navy-500 font-body text-[15px] leading-relaxed">
        "{testimonial.quote}"
      </blockquote>

      <div className="flex items-center gap-3 pt-2 border-t border-navy-100">
        <div
          className={cn(
            'w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold font-mono',
            testimonial.color
          )}
          aria-hidden="true"
        >
          {testimonial.avatar}
        </div>
        <div>
          <p className="text-sm font-semibold text-navy font-body leading-tight">
            {testimonial.name}
          </p>
          <div className="flex items-center gap-1 mt-0.5">
            <MapPin size={10} className="text-navy-300" aria-hidden="true" />
            <p className="text-xs text-navy-400 font-body">
              {testimonial.role} · {testimonial.location}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function TestimonialsSection() {
  const col0 = [testimonials[0], testimonials[3]]
  const col1 = [testimonials[1], testimonials[4]]
  const col2 = [testimonials[2]]

  return (
    <Section id="testimonials" className="bg-bg-subtle">
      <SectionHeader
        index="07"
        label="Testimonials"
        title={
          <>
            Real people. <span className="text-blue-accent">Real results.</span>
          </>
        }
        description="From Lagos to Kano, here's what Nigerians are saying about Moniq."
        className="mb-14"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:items-start">
        <div className="flex flex-col gap-5">
          {col0.map((t, i) => <TestimonialCard key={t.name} testimonial={t} index={i} />)}
        </div>
        <div className="flex flex-col gap-5 md:mt-10">
          {col1.map((t, i) => <TestimonialCard key={t.name} testimonial={t} index={i + 2} />)}
        </div>
        <div className="flex flex-col gap-5">
          {col2.map((t, i) => <TestimonialCard key={t.name} testimonial={t} index={i + 4} />)}
        </div>
      </div>
    </Section>
  )
}
