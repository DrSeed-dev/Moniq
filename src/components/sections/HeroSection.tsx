// src/components/sections/HeroSection.tsx
//
// The hero is now product-led: the headline sits on the left and a working
// send-money demo sits on the right. A visitor can use the product before
// scrolling, instead of only reading about it.
//
// The centred-headline-over-buttons layout is the most common landing page
// template there is. Splitting the hero this way is what changes the first
// impression.
//
// The rosette behind the card is the Guilloche component: banknote-style line
// work, drawn in code, at very low opacity.

import { motion } from 'framer-motion'
import { CreditCard, ShieldCheck, Zap } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Guilloche } from '@/components/ui/Guilloche'
import { Section } from '@/components/layout/Section'
import { SendMoneyCard } from '@/components/sections/SendMoneyCard'

const trustSignals = [
  { icon: ShieldCheck, text: 'Bank-grade security' },
  { icon: Zap,         text: '2-minute setup'      },
  { icon: CreditCard,  text: 'Zero fees forever'   },
]

const from = { opacity: 0, y: 20 }
const to   = { opacity: 1, y: 0 }

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function HeroSection() {
  return (
    <Section id="hero" className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 90% 55% at 50% -5%, rgba(0,82,255,0.055) 0%, transparent 65%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(8,13,26,1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(8,13,26,1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

        {/* Left: message */}
        <div>
          <motion.div
            initial={from}
            animate={to}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0 }}
            className="mb-8"
          >
            <div className="badge-gradient-border inline-flex items-center gap-2.5">
              <span
                className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest"
                style={{ background: 'linear-gradient(135deg, #0052FF, #00C49A)', color: '#fff' }}
              >
                New
              </span>
              <span className="pr-1 font-body text-[13px] font-medium text-navy-500">
                Moniq is launching in Nigeria
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={from}
            animate={to}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.08 }}
            className="mb-6 font-display text-[44px] font-extrabold leading-[1.06] tracking-[-0.03em] text-navy md:text-[60px] lg:text-[68px]"
          >
            Banking built for <span className="text-gradient">modern Nigeria</span>
          </motion.h1>

          <motion.p
            initial={from}
            animate={to}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.16 }}
            className="mb-10 max-w-xl font-body text-lg leading-relaxed text-navy-400 md:text-xl"
          >
            Send money instantly, save with purpose, and grow your business, all on one
            platform built for the speed and ambition of Nigeria's digital generation.
          </motion.p>

          <motion.div
            initial={from}
            animate={to}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.24 }}
            className="mb-10 flex flex-col gap-3 sm:flex-row"
          >
            <Button variant="primary" size="lg" onClick={() => scrollToSection('waitlist')}>
              Open a free account
            </Button>
            <Button variant="ghost" size="lg" onClick={() => scrollToSection('how-it-works')}>
              See how it works
            </Button>
          </motion.div>

          <motion.div
            initial={from}
            animate={to}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.32 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {trustSignals.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon size={15} className="text-navy-300" aria-hidden="true" />
                <span className="font-body text-sm font-medium text-navy-400">{text}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: working demo on a banknote rosette */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut', delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          <Guilloche className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 text-blue-accent opacity-[0.16]" />
          <div className="relative">
            <SendMoneyCard />
          </div>
        </motion.div>

      </div>
    </Section>
  )
}
