// src/components/sections/CTASection.tsx
//
// The page's waitlist (id="waitlist"). The Hero's "Open a free account" button
// scrolls here. It is now a real email form with validation and a success
// state, written with plain React state on purpose.
//
// WHY NO FORM LIBRARY: learn the fundamentals first. When you build the signup
// page you will use React Hook Form and Zod, and having written the manual
// version here, you will see exactly what those libraries do for you.
//
// DEMO ONLY: the email is checked and then thrown away. Nothing is stored and
// nothing is sent. The form says so.

import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { Guilloche } from '@/components/ui/Guilloche'
import { cn } from '@/utils/cn'

type Status = 'idle' | 'submitting' | 'done'

// A pragmatic check: something, an @, something, a dot, something.
// Real email validation happens on a server; this only catches obvious typos.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getEmailError(email: string): string | null {
  if (email.trim() === '') return 'Enter your email address'
  if (!EMAIL_PATTERN.test(email.trim())) return 'That email does not look right'
  return null
}

export function CTASection() {
  const uid = useId()
  const [email, setEmail]         = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus]       = useState<Status>('idle')
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  const error = submitted ? getEmailError(email) : null

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value)
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
    if (getEmailError(email)) return

    setStatus('submitting')
    timerRef.current = window.setTimeout(() => setStatus('done'), 900)
  }

  return (
    <section id="waitlist" className="section-padding bg-white">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-3xl px-8 py-16 text-center md:px-16 md:py-24"
          style={{ background: 'linear-gradient(145deg, #080D1A 0%, #0D1530 50%, #111827 100%)' }}
        >
          {/* Background details */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div
              className="absolute left-1/2 top-0 h-[300px] w-[500px] -translate-x-1/2"
              style={{ background: 'radial-gradient(ellipse, rgba(0,82,255,0.18) 0%, transparent 70%)' }}
            />
            <Guilloche className="absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 text-white opacity-[0.07]" />
          </div>

          <div className="relative z-10 mx-auto max-w-3xl">

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
              className="mb-8 font-mono text-xs font-medium uppercase tracking-widest text-white/50"
            >
              Early access
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: 'easeOut', delay: 0.15 }}
              className="mb-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white md:text-5xl lg:text-6xl"
            >
              Your money deserves <br className="hidden sm:block" />
              <span className="text-gradient">better banking</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
              className="mx-auto mb-10 max-w-xl font-body text-lg leading-relaxed text-white/50"
            >
              We're rolling out access in batches. Leave your email and get in early.
            </motion.p>

            {/* Form / success */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.25 }}
              className="mx-auto max-w-md"
            >
              <AnimatePresence mode="wait" initial={false}>
                {status === 'done' ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="rounded-2xl border border-white/10 bg-white/5 px-6 py-6"
                    role="status"
                  >
                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-mint/20">
                      <Check size={20} className="text-mint" aria-hidden="true" />
                    </div>
                    <p className="font-display text-lg font-bold text-white">You're on the list</p>
                    <p className="mt-1 font-body text-sm text-white/50">
                      This is a demo, so your email was not stored.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <div className="flex-1 text-left">
                        <label htmlFor={`${uid}-email`} className="sr-only">
                          Email address
                        </label>
                        <input
                          id={`${uid}-email`}
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={handleChange}
                          aria-invalid={error ? true : undefined}
                          aria-describedby={error ? `${uid}-email-error` : undefined}
                          className={cn(
                            'w-full rounded-xl border bg-white/5 px-4 py-4 font-body text-base text-white transition-colors duration-150 placeholder:text-white/30 focus:border-blue-accent focus:outline-none focus:ring-4 focus:ring-blue-accent/20',
                            error ? 'border-orange' : 'border-white/15 hover:border-white/25'
                          )}
                        />
                        {error && (
                          <p id={`${uid}-email-error`} className="mt-2 font-body text-sm text-orange">
                            {error}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 self-start rounded-xl bg-blue-accent px-7 py-4 font-body text-base font-semibold text-white shadow-[0_2px_12px_rgba(0,82,255,0.4)] transition-all duration-200 hover:bg-blue-hover hover:shadow-[0_4px_20px_rgba(0,82,255,0.5)] disabled:cursor-not-allowed disabled:opacity-70 sm:self-auto"
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                            Joining
                          </>
                        ) : (
                          <>
                            Join waitlist
                            <ArrowRight size={16} aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>

                    <p className="mt-4 font-body text-sm text-white/30">
                      Demo form. Your email is checked, then discarded.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.35 }}
              className="mt-8 font-body text-sm text-white/30"
            >
              <a href="#features" className="underline-offset-4 transition-colors hover:text-white/60 hover:underline">
                Not ready yet? See what Moniq does
              </a>
            </motion.p>

          </div>
        </motion.div>
      </div>
    </section>
  )
}
