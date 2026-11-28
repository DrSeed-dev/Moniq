// src/components/sections/BusinessSection.tsx
//
// PURPOSE: Gives the "Business" link in the Navbar and Footer a real target,
// and backs up the Business plan sold in Pricing and the FAQ.
//
// DESIGN: The mirror of AppShowcaseSection. There the mockup sits on the
// right; here it sits on the left on desktop. Alternating sides gives the
// page a visual rhythm as you scroll.
//
// ON MOBILE: the copy comes first in the DOM, so it reads first.
// `lg:order-first` moves the mockup to the left only on large screens.
// Changing visual order with CSS while keeping a sensible DOM order is
// good for accessibility, because screen readers follow DOM order.
//
// The payroll card is pure HTML and CSS. No image files.

import { motion } from 'framer-motion'
import { Briefcase, Layers, Users, FileText, ShieldCheck, Check, ArrowRight } from 'lucide-react'
import { Section } from '@/components/layout/Section'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'
import { cn } from '@/utils/cn'

// ─── Data ─────────────────────────────────────────────────────────────────────

interface Capability {
  icon:  React.ReactNode
  title: string
  body:  string
}

const capabilities: Capability[] = [
  {
    icon:  <Layers size={18} aria-hidden="true" />,
    title: 'Bulk payments',
    body:  'Pay your whole team or all your suppliers in one batch, across any Nigerian bank.',
  },
  {
    icon:  <Users size={18} aria-hidden="true" />,
    title: 'Payroll and team access',
    body:  'Run payroll on schedule and give each team member access scoped to their role.',
  },
  {
    icon:  <FileText size={18} aria-hidden="true" />,
    title: 'Invoicing',
    body:  'Send invoices to customers and get paid straight into your business account.',
  },
  {
    icon:  <ShieldCheck size={18} aria-hidden="true" />,
    title: 'Approval controls',
    body:  'Require a second approval on large transfers, with a full audit trail.',
  },
]

interface PayrollRow {
  initials: string
  name:     string
  bank:     string
  amount:   string
  status:   'sent' | 'queued'
}

const payrollRows: PayrollRow[] = [
  { initials: 'CE', name: 'Chioma Eze',     bank: 'GTBank',  amount: '250,000', status: 'sent'   },
  { initials: 'IM', name: 'Ibrahim Musa',   bank: 'Access',  amount: '180,000', status: 'sent'   },
  { initials: 'FA', name: 'Folake Adeyemi', bank: 'Zenith',  amount: '210,000', status: 'sent'   },
  { initials: 'SB', name: 'Segun Bello',    bank: 'Kuda',    amount: '165,000', status: 'queued' },
]

// ─── Payroll Mockup ───────────────────────────────────────────────────────────

function PayrollMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="lg:order-first w-full max-w-md mx-auto"
    >
      <div className="rounded-3xl bg-white border border-navy-100 shadow-card-hover p-6">

        {/* Card header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-xs font-semibold font-body text-navy-400 tracking-wide uppercase mb-1">
              March payroll
            </p>
            <p className="text-2xl font-bold font-mono text-navy tracking-tight">
              ₦2,480,000
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-blue-light border border-blue-mid text-[11px] font-semibold font-body text-blue-accent">
            12 recipients
          </span>
        </div>

        {/* Recipient rows */}
        <ul className="flex flex-col divide-y divide-navy-100">
          {payrollRows.map((row, i) => (
            <motion.li
              key={row.name}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: 0.2 + i * 0.08 }}
              className="flex items-center gap-3 py-3"
            >
              <div
                className="w-9 h-9 rounded-full bg-bg-subtle border border-navy-100 flex items-center justify-center flex-shrink-0"
                aria-hidden="true"
              >
                <span className="text-[11px] font-bold font-mono text-navy-500">{row.initials}</span>
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold font-body text-navy truncate">{row.name}</p>
                <p className="text-xs font-body text-navy-400">{row.bank}</p>
              </div>

              <div className="text-right flex-shrink-0">
                <p className="text-sm font-bold font-mono text-navy">₦{row.amount}</p>
                <span
                  className={cn(
                    'inline-flex items-center gap-1 text-[11px] font-semibold font-body',
                    row.status === 'sent' ? 'text-mint' : 'text-navy-400'
                  )}
                >
                  {row.status === 'sent' && <Check size={11} aria-hidden="true" />}
                  {row.status === 'sent' ? 'Sent' : 'Queued'}
                </span>
              </div>
            </motion.li>
          ))}
        </ul>

        {/* Batch progress */}
        <div className="mt-5 pt-5 border-t border-navy-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold font-body text-navy-500">Batch progress</span>
            <span className="text-xs font-mono text-navy-400">9 of 12 sent</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-navy-100 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '75%' }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
              className="h-full rounded-full bg-blue-accent"
            />
          </div>
        </div>

      </div>
    </motion.div>
  )
}

// ─── Section Shell ────────────────────────────────────────────────────────────

export function BusinessSection() {
  const { showToast } = useToast()

  return (
    <Section id="business" className="bg-bg-subtle">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">

        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          {/* Eyebrow uses an icon rather than a dot */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-light border border-blue-mid mb-6">
            <Briefcase size={13} className="text-blue-accent" aria-hidden="true" />
            <span className="text-xs font-semibold font-body text-blue-accent tracking-wide uppercase">
              Moniq Business
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-navy tracking-tight mb-5 leading-[1.1]">
            Run your business finances{' '}
            <span className="text-gradient">from one place</span>
          </h2>

          <p className="text-navy-400 font-body text-lg leading-relaxed mb-8 max-w-lg">
            Built for the way Nigerian businesses actually operate: paying
            suppliers, running payroll, and chasing invoices without
            juggling three different apps.
          </p>

          <ul className="flex flex-col gap-5 mb-10">
            {capabilities.map((item, i) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 + i * 0.08 }}
                className="flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-light text-blue-accent flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-base font-display font-bold text-navy mb-0.5">{item.title}</h3>
                  <p className="text-sm font-body text-navy-400 leading-relaxed">{item.body}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <Button
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight size={16} aria-hidden="true" />}
            onClick={() => showToast('Business onboarding opens at launch')}
          >
            Talk to sales
          </Button>
        </motion.div>

        {/* Mockup */}
        <PayrollMockup />

      </div>
    </Section>
  )
}
