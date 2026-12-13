// src/components/sections/AppShowcaseSection.tsx
//
// The phone mockup is now clickable. Three tabs (Home, Send, Save) switch
// between three small working screens, built entirely in HTML, CSS and React.
// No screenshots.
//
// WHAT IT TEACHES
//   Tabs. One piece of state, `tab`, decides which screen shows. Switching tabs
//   is just changing that value; AnimatePresence plays the exit and enter.
//
//   Accessibility for custom widgets. A tab bar is not a native element, so we
//   add the ARIA roles by hand (tablist, tab, tabpanel), link each tab to its
//   panel, and support the arrow keys. That is what a native control would give
//   you for free; a custom one has to be told.
//
//   Local state. Each screen keeps its own state (who you are sending to, how
//   much you have saved). It resets when you leave the screen, which is fine for
//   a demo.

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  House,
  PiggyBank,
  Send,
  type LucideIcon,
} from 'lucide-react'
import { Section } from '@/components/layout/Section'
import { AnimatedNumber } from '@/components/ui/AnimatedNumber'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { cn } from '@/utils/cn'
import { formatNaira } from '@/utils/format'

// ─── Data ─────────────────────────────────────────────────────────────────────

type TabId = 'home' | 'send' | 'save'

interface TabDef {
  id:    TabId
  label: string
  icon:  LucideIcon
}

const TABS: TabDef[] = [
  { id: 'home', label: 'Home', icon: House     },
  { id: 'send', label: 'Send', icon: Send      },
  { id: 'save', label: 'Save', icon: PiggyBank },
]

const highlights = [
  'Real-time balance and transaction updates',
  'Instant transfers to 200+ Nigerian banks',
  'Smart savings goals with progress tracking',
  'Spending analytics by category',
]

const mockTransactions = [
  { icon: ArrowUpRight,  label: 'Transfer to Emeka', amount: '- ₦25,000',  time: '2 min ago', tone: 'out' },
  { icon: ArrowDownLeft, label: 'Salary · GTBank',   amount: '+ ₦350,000', time: '1 hr ago',  tone: 'in'  },
  { icon: ArrowUpRight,  label: 'Konga purchase',    amount: '- ₦12,500',  time: 'Yesterday', tone: 'out' },
]

const CONTACTS = [
  { initials: 'EN', name: 'Emeka'  },
  { initials: 'NC', name: 'Ngozi'  },
  { initials: 'TA', name: 'Tunde'  },
  { initials: 'HB', name: 'Halima' },
]
const AMOUNT_CHIPS = [5000, 10000, 25000]

const GOAL_AMOUNT   = 1_000_000
const TOP_UP_AMOUNT = 50_000
const START_SAVED   = 680_000

// ─── Screens ──────────────────────────────────────────────────────────────────

function HomeScreen() {
  return (
    <div className="flex h-full flex-col">
      <div className="bg-navy px-5 pb-5 pt-2">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="font-body text-[11px] text-white/50">Good morning,</p>
            <p className="font-display text-base font-bold text-white">Adaeze</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/20 bg-white/10">
            <span className="font-mono text-xs font-bold text-white">AO</span>
          </div>
        </div>

        <div
          className="relative overflow-hidden rounded-2xl p-4"
          style={{ background: 'linear-gradient(135deg, #0052FF 0%, #0041CC 60%, #003AB8 100%)' }}
        >
          <div
            className="absolute right-0 top-0 h-24 w-24 opacity-20"
            style={{ background: 'radial-gradient(circle, #00C49A, transparent 70%)' }}
            aria-hidden="true"
          />
          <p className="mb-1 font-body text-[10px] text-white/60">Total balance</p>
          <p className="mb-3 font-mono text-2xl font-bold tracking-tight text-white">
            {formatNaira(1_285_430)}
            <span className="text-base text-white/60">.00</span>
          </p>
          <span className="font-mono text-[10px] tracking-widest text-white/50">•••• •••• •••• 4821</span>
        </div>
      </div>

      <div className="flex-1 bg-white px-4 pt-4">
        <p className="mb-3 font-body text-xs font-bold tracking-wide text-navy">Recent activity</p>
        <ul className="flex flex-col gap-3">
          {mockTransactions.map((tx) => (
            <li key={tx.label} className="flex items-center gap-3">
              <div
                className={cn(
                  'flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl',
                  tx.tone === 'in' ? 'bg-mint-light text-mint' : 'bg-orange/8 text-orange'
                )}
              >
                <tx.icon size={14} aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-body text-[11px] font-semibold text-navy">{tx.label}</p>
                <p className="font-body text-[10px] text-navy-400">{tx.time}</p>
              </div>
              <span
                className={cn(
                  'flex-shrink-0 font-mono text-[11px] font-bold',
                  tx.tone === 'in' ? 'text-mint' : 'text-orange'
                )}
              >
                {tx.amount}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function SendScreen() {
  const [contact, setContact] = useState(0)
  const [amount, setAmount]   = useState(10000)
  const [sent, setSent]       = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  function handleSend() {
    if (sent) return
    setSent(true)
    timerRef.current = window.setTimeout(() => setSent(false), 1800)
  }

  return (
    <div className="flex h-full flex-col">
      <div className="bg-navy px-5 pb-5 pt-2">
        <p className="font-display text-base font-bold text-white">Send money</p>
        <p className="font-body text-[11px] text-white/50">Choose who to pay</p>
      </div>

      <div className="flex flex-1 flex-col bg-white px-4 pt-4">
        <p className="mb-2.5 font-body text-xs font-bold tracking-wide text-navy">Frequent</p>
        <div className="mb-5 flex gap-3">
          {CONTACTS.map((person, i) => (
            <button
              key={person.name}
              type="button"
              onClick={() => setContact(i)}
              aria-pressed={contact === i}
              className="flex flex-col items-center gap-1"
            >
              <span
                className={cn(
                  'flex h-11 w-11 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-colors duration-150',
                  contact === i
                    ? 'border-blue-accent bg-blue-light text-blue-accent'
                    : 'border-navy-100 bg-bg-subtle text-navy-500'
                )}
              >
                {person.initials}
              </span>
              <span className="font-body text-[10px] text-navy-400">{person.name}</span>
            </button>
          ))}
        </div>

        <p className="mb-2.5 font-body text-xs font-bold tracking-wide text-navy">Amount</p>
        <p className="mb-3 font-mono text-3xl font-bold tracking-tight text-navy">{formatNaira(amount)}</p>
        <div className="mb-5 flex gap-2">
          {AMOUNT_CHIPS.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setAmount(value)}
              aria-pressed={amount === value}
              className={cn(
                'rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition-colors duration-150',
                amount === value
                  ? 'border-blue-accent bg-blue-light text-blue-accent'
                  : 'border-navy-100 text-navy-500'
              )}
            >
              {formatNaira(value)}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleSend}
          className={cn(
            'mt-auto mb-4 flex items-center justify-center gap-2 rounded-xl py-3 font-body text-sm font-semibold text-white transition-colors duration-200',
            sent ? 'bg-mint' : 'bg-blue-accent'
          )}
        >
          {sent ? (
            <>
              <Check size={15} aria-hidden="true" />
              Sent
            </>
          ) : (
            `Send to ${CONTACTS[contact].name}`
          )}
        </button>
      </div>
    </div>
  )
}

function SaveScreen() {
  const [saved, setSaved] = useState(START_SAVED)

  const progress = saved / GOAL_AMOUNT
  const reached  = saved >= GOAL_AMOUNT
  const radius        = 40
  const circumference = 2 * Math.PI * radius

  return (
    <div className="flex h-full flex-col">
      <div className="bg-navy px-5 pb-5 pt-2">
        <p className="font-display text-base font-bold text-white">Savings goals</p>
        <p className="font-body text-[11px] text-white/50">House deposit</p>
      </div>

      <div className="flex flex-1 flex-col items-center bg-white px-4 pt-6">
        <div className="relative mb-4 h-32 w-32">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="50" cy="50" r={radius} fill="none" stroke="#E8EBF4" strokeWidth="9" />
            <motion.circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#00C49A"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: circumference * (1 - progress) }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <AnimatedNumber
              value={Math.round(progress * 100)}
              format={(n) => `${n}%`}
              className="font-mono text-2xl font-bold text-navy"
            />
          </div>
        </div>

        <p className="font-mono text-sm font-bold text-navy">{formatNaira(saved)}</p>
        <p className="mb-5 font-body text-[11px] text-navy-400">of {formatNaira(GOAL_AMOUNT)} goal</p>

        <button
          type="button"
          disabled={reached}
          onClick={() => setSaved((prev) => Math.min(prev + TOP_UP_AMOUNT, GOAL_AMOUNT))}
          className={cn(
            'mt-auto mb-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-body text-sm font-semibold text-white transition-colors duration-200',
            reached ? 'bg-mint' : 'bg-blue-accent'
          )}
        >
          {reached ? (
            <>
              <CheckCircle2 size={15} aria-hidden="true" />
              Goal reached
            </>
          ) : (
            `Top up ${formatNaira(TOP_UP_AMOUNT)}`
          )}
        </button>
      </div>
    </div>
  )
}

// ─── Tab bar ──────────────────────────────────────────────────────────────────

function TabBar({ active, onChange }: { active: TabId; onChange: (id: TabId) => void }) {
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({ home: null, send: null, save: null })

  // ARIA tabs pattern: left and right arrows move between tabs.
  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const current = TABS.findIndex((t) => t.id === active)
    let next = current

    if (e.key === 'ArrowRight') next = (current + 1) % TABS.length
    else if (e.key === 'ArrowLeft') next = (current - 1 + TABS.length) % TABS.length
    else return

    e.preventDefault()
    onChange(TABS[next].id)
    tabRefs.current[TABS[next].id]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label="Moniq app screens"
      onKeyDown={handleKeyDown}
      className="flex border-t border-navy-100 bg-white px-3"
    >
      {TABS.map((tab) => {
        const isActive = tab.id === active
        return (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[tab.id] = el
            }}
            type="button"
            role="tab"
            id={`phone-tab-${tab.id}`}
            aria-selected={isActive}
            aria-controls="phone-panel"
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={cn(
              'relative flex flex-1 flex-col items-center gap-1 py-3 font-body text-[10px] font-semibold transition-colors duration-150',
              isActive ? 'text-blue-accent' : 'text-navy-400 hover:text-navy'
            )}
          >
            {isActive && (
              <motion.span
                layoutId="phone-tab-indicator"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                className="absolute left-1/4 right-1/4 top-0 h-0.5 rounded-full bg-blue-accent"
              />
            )}
            <tab.icon size={18} aria-hidden="true" />
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}

// ─── Phone ────────────────────────────────────────────────────────────────────

function Phone({ isInView }: { isInView: boolean }) {
  const [tab, setTab] = useState<TabId>('home')

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
      className="relative mx-auto w-[300px] md:w-[320px]"
    >
      <div
        className="relative overflow-hidden rounded-[2.5rem] border-[6px] border-navy/10 bg-white"
        style={{ boxShadow: '0 32px 80px rgba(8,13,26,0.18), 0 8px 24px rgba(0,82,255,0.10)' }}
      >
        {/* Status bar */}
        <div className="flex items-center justify-between bg-navy px-6 pb-1 pt-4">
          <span className="font-mono text-[10px] text-white/60">9:41</span>
          <div className="flex items-center gap-1" aria-hidden="true">
            {[3, 5, 7, 9].map((h) => (
              <div key={h} style={{ height: h, width: 3 }} className="rounded-sm bg-white/70" />
            ))}
          </div>
        </div>

        {/* Screen */}
        <div
          role="tabpanel"
          id="phone-panel"
          aria-labelledby={`phone-tab-${tab}`}
          className="h-[420px] overflow-hidden bg-white"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="h-full"
            >
              {tab === 'home' && <HomeScreen />}
              {tab === 'send' && <SendScreen />}
              {tab === 'save' && <SaveScreen />}
            </motion.div>
          </AnimatePresence>
        </div>

        <TabBar active={tab} onChange={setTab} />
      </div>

      {/* Floating notification */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.85 }}
        className="absolute -right-8 top-24 w-44 rounded-2xl border border-navy-100 bg-white p-3 shadow-card-hover"
      >
        <div className="flex items-start gap-2">
          <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-mint-light">
            <ArrowDownLeft size={13} className="text-mint" aria-hidden="true" />
          </div>
          <div>
            <p className="font-body text-[10px] font-bold leading-tight text-navy">Money received</p>
            <p className="font-body text-[10px] text-navy-400">₦350,000 from GTBank</p>
          </div>
        </div>
      </motion.div>

      <p className="mt-8 text-center font-body text-xs text-navy-400">
        Tap the tabs. This is a live demo.
      </p>
    </motion.div>
  )
}

// ─── Section Shell ────────────────────────────────────────────────────────────

export function AppShowcaseSection() {
  const ref      = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <Section id="app" className="overflow-hidden bg-bg-subtle">
      <div ref={ref} className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-12">

        {/* Copy */}
        <div>
          <SectionHeader
            index="02"
            label="The Moniq app"
            align="left"
            title={
              <>
                Your entire financial life,{' '}
                <span className="text-blue-accent">one screen</span>
              </>
            }
            description="Designed from the ground up for the Nigerian user: fast, intuitive, and built to handle everything from daily transfers to long-term savings goals."
            className="mb-8"
          />

          <ul className="flex flex-col gap-4">
            {highlights.map((text, i) => (
              <motion.li
                key={text}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 + i * 0.08 }}
                className="flex items-center gap-3"
              >
                <CheckCircle2 size={18} className="flex-shrink-0 text-mint" aria-hidden="true" />
                <span className="font-body text-base text-navy-500">{text}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Phone */}
        <div className="flex items-center justify-center py-4 lg:py-0">
          <Phone isInView={isInView} />
        </div>

      </div>
    </Section>
  )
}
