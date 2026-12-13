// src/components/sections/SendMoneyCard.tsx
//
// A working "send money" demo that sits in the hero. The visitor picks a bank,
// types an account number and an amount, and sends. Nothing is sent anywhere:
// it is a front-end demo, and the card says so.
//
// WHAT IT TEACHES
//   Controlled inputs. React state is the single source of truth for each field,
//   and the input just displays it. In plain JS you would read input.value when
//   the user submits. In React, every keystroke goes through onChange into
//   state, and the screen is drawn from that state.
//
//   Derived values. `amount`, the error messages and the "Send ₦X" label are
//   NOT stored in state. They are calculated from the state we already have,
//   every render. Storing them separately would let them drift out of sync.
//
//   Validation timing. Errors stay hidden until the visitor has left a field
//   (blur) or tried to submit. Nobody likes a red error while still typing.
//
//   Cleanup. The fake "sending" delay is a setTimeout. We clear it if the
//   component unmounts first, otherwise it would try to update state on
//   something that no longer exists.

import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { TYPICAL_BANK_FEE } from '@/constants/fees'
import { cn } from '@/utils/cn'
import { formatNaira, formatNairaExact, formatNumber } from '@/utils/format'

// ─── Constants ────────────────────────────────────────────────────────────────

const BANKS = [
  'Access Bank',
  'Fidelity Bank',
  'First Bank',
  'GTBank',
  'Kuda',
  'OPay',
  'Sterling Bank',
  'UBA',
  'Wema Bank',
  'Zenith Bank',
]

const QUICK_AMOUNTS = [5000, 20000, 50000]
const MIN_AMOUNT = 100
const MAX_AMOUNT = 5_000_000
const ACCOUNT_LENGTH = 10 // Nigerian bank account numbers (NUBAN) have 10 digits

type Status = 'idle' | 'sending' | 'sent'

// ─── Validation (pure functions: same input, same output, no side effects) ────

function getAccountError(account: string): string | null {
  if (account.length === 0) return `Enter the ${ACCOUNT_LENGTH}-digit account number`
  if (account.length < ACCOUNT_LENGTH) return `Account numbers have ${ACCOUNT_LENGTH} digits`
  return null
}

function getAmountError(amount: number): string | null {
  if (amount === 0) return 'Enter an amount'
  if (amount < MIN_AMOUNT) return `Minimum transfer is ${formatNaira(MIN_AMOUNT)}`
  if (amount > MAX_AMOUNT) return `Maximum per transfer is ${formatNaira(MAX_AMOUNT)}`
  return null
}

// ─── Styling helpers ──────────────────────────────────────────────────────────

const fieldBase =
  'w-full rounded-xl border bg-white px-4 py-3 font-body text-sm text-navy transition-colors duration-150 placeholder:text-navy-200 focus:border-blue-accent focus:outline-none focus:ring-4 focus:ring-blue-accent/10'

function fieldClass(hasError: boolean): string {
  return cn(fieldBase, hasError ? 'border-orange' : 'border-navy-100 hover:border-navy-200')
}

const labelClass = 'mb-1.5 block font-body text-xs font-semibold text-navy-500'
const errorClass = 'mt-1.5 font-body text-xs text-orange'

// ─── Component ────────────────────────────────────────────────────────────────

export function SendMoneyCard() {
  // useId gives each instance unique, stable ids so labels and error messages
  // can be linked to their inputs (needed for screen readers).
  const uid = useId()

  const [bank, setBank]               = useState('')
  const [account, setAccount]         = useState('')
  const [amountDigits, setAmountDigits] = useState('')
  const [touched, setTouched]         = useState({ account: false, amount: false })
  const [submitted, setSubmitted]     = useState(false)
  const [status, setStatus]           = useState<Status>('idle')

  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  // Derived values, recalculated every render, never stored in state.
  const amount       = amountDigits === '' ? 0 : Number(amountDigits)
  const bankError    = bank === '' ? 'Choose a bank' : null
  const accountError = getAccountError(account)
  const amountError  = getAmountError(amount)

  const bankMessage    = submitted ? bankError : null
  const accountMessage = touched.account || submitted ? accountError : null
  const amountMessage  = touched.amount || submitted ? amountError : null

  const sendLabel =
    status === 'sending' ? 'Sending' : amount > 0 && !amountError ? `Send ${formatNaira(amount)}` : 'Send money'

  function handleAccountChange(e: ChangeEvent<HTMLInputElement>) {
    // Keep digits only, max 10. The user can paste "0123 456 789" and it still works.
    setAccount(e.target.value.replace(/\D/g, '').slice(0, ACCOUNT_LENGTH))
  }

  function handleAmountChange(e: ChangeEvent<HTMLInputElement>) {
    // Store raw digits (no commas, no leading zeros). We format them for display.
    setAmountDigits(e.target.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 8))
  }

  function handleQuickAmount(value: number) {
    setAmountDigits(String(value))
    setTouched((prev) => ({ ...prev, amount: true }))
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
    if (bankError || accountError || amountError) return

    setStatus('sending')
    timerRef.current = window.setTimeout(() => setStatus('sent'), 1400)
  }

  function reset() {
    setBank('')
    setAccount('')
    setAmountDigits('')
    setTouched({ account: false, amount: false })
    setSubmitted(false)
    setStatus('idle')
  }

  return (
    <div className="rounded-3xl border border-navy-100 bg-white p-6 shadow-card-hover md:p-7">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-navy">Send money</h2>
        <span className="rounded-md border border-navy-100 px-2 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-navy-400">
          Live demo
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {status === 'sent' ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="py-6 text-center"
          >
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-mint-light"
            >
              <Check size={26} className="text-mint" aria-hidden="true" />
            </motion.div>

            <p className="font-mono text-2xl font-bold tracking-tight text-navy">{formatNaira(amount)}</p>
            <p className="mt-1 font-body text-sm text-navy-400">
              sent to {bank} · •••• {account.slice(-4)}
            </p>
            <p className="mt-4 font-body text-xs text-navy-400">Demo only. No money moved.</p>

            <Button variant="secondary" size="md" className="mt-6" onClick={reset}>
              Send another
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="flex flex-col gap-4"
          >
            {/* Bank */}
            <div>
              <label htmlFor={`${uid}-bank`} className={labelClass}>
                Recipient bank
              </label>
              <div className="relative">
                <select
                  id={`${uid}-bank`}
                  value={bank}
                  onChange={(e) => setBank(e.target.value)}
                  aria-invalid={bankMessage ? true : undefined}
                  aria-describedby={bankMessage ? `${uid}-bank-error` : undefined}
                  className={cn(fieldClass(Boolean(bankMessage)), 'appearance-none pr-10', bank === '' && 'text-navy-200')}
                >
                  <option value="">Select a bank</option>
                  {BANKS.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-navy-400"
                  aria-hidden="true"
                />
              </div>
              {bankMessage && (
                <p id={`${uid}-bank-error`} className={errorClass}>
                  {bankMessage}
                </p>
              )}
            </div>

            {/* Account number */}
            <div>
              <label htmlFor={`${uid}-account`} className={labelClass}>
                Account number
              </label>
              <input
                id={`${uid}-account`}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder="0123456789"
                value={account}
                onChange={handleAccountChange}
                onBlur={() => setTouched((prev) => ({ ...prev, account: true }))}
                aria-invalid={accountMessage ? true : undefined}
                aria-describedby={accountMessage ? `${uid}-account-error` : undefined}
                className={cn(fieldClass(Boolean(accountMessage)), 'font-mono tracking-wider')}
              />
              {accountMessage && (
                <p id={`${uid}-account-error`} className={errorClass}>
                  {accountMessage}
                </p>
              )}
            </div>

            {/* Amount */}
            <div>
              <label htmlFor={`${uid}-amount`} className={labelClass}>
                Amount
              </label>
              <div className="relative">
                <span
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm text-navy-400"
                  aria-hidden="true"
                >
                  ₦
                </span>
                <input
                  id={`${uid}-amount`}
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="0"
                  value={amountDigits === '' ? '' : formatNumber(amount)}
                  onChange={handleAmountChange}
                  onBlur={() => setTouched((prev) => ({ ...prev, amount: true }))}
                  aria-invalid={amountMessage ? true : undefined}
                  aria-describedby={amountMessage ? `${uid}-amount-error` : undefined}
                  className={cn(fieldClass(Boolean(amountMessage)), 'pl-9 font-mono')}
                />
              </div>
              {amountMessage && (
                <p id={`${uid}-amount-error`} className={errorClass}>
                  {amountMessage}
                </p>
              )}

              <div className="mt-2.5 flex flex-wrap gap-2">
                {QUICK_AMOUNTS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => handleQuickAmount(value)}
                    aria-pressed={amount === value}
                    className={cn(
                      'rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors duration-150',
                      amount === value
                        ? 'border-blue-accent bg-blue-light text-blue-accent'
                        : 'border-navy-100 text-navy-500 hover:border-navy-200 hover:bg-bg-subtle'
                    )}
                  >
                    {formatNaira(value)}
                  </button>
                ))}
              </div>
            </div>

            {/* Fee comparison */}
            <dl className="divide-y divide-navy-100 rounded-xl border border-navy-100 bg-bg-subtle font-body text-sm">
              <div className="flex items-center justify-between px-4 py-2.5">
                <dt className="text-navy-400">Moniq fee</dt>
                <dd className="font-mono font-semibold text-mint">{formatNairaExact(0)}</dd>
              </div>
              <div className="flex items-center justify-between px-4 py-2.5">
                <dt className="text-navy-400">Typical bank fee</dt>
                <dd className="font-mono text-navy-400 line-through">{formatNairaExact(TYPICAL_BANK_FEE)}</dd>
              </div>
              <div className="flex items-center justify-between px-4 py-2.5">
                <dt className="text-navy-400">Arrives</dt>
                <dd className="font-semibold text-navy">In seconds</dd>
              </div>
            </dl>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={status === 'sending'}
              rightIcon={<ArrowRight size={16} aria-hidden="true" />}
            >
              {sendLabel}
            </Button>

            <p className="text-center font-body text-xs text-navy-400">
              Try it. Nothing is sent and nothing is stored.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
