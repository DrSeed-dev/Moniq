// src/components/sections/MobileAppSection.tsx
//
// App download section. The store badges are real <button>s that show a toast,
// because there is no app to download yet. (They used to be href="#", which just
// jumped to the top of the page.)
//
// The fake "4.9 rating" line is gone: a rating for an app that does not exist
// is a claim we cannot back up. It now just says where the app will launch.
//
// Apple and Google Play marks are inline SVG because icon libraries do not
// include brand logos.

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Smartphone } from 'lucide-react'
import { Guilloche } from '@/components/ui/Guilloche'
import { Logo } from '@/components/ui/Logo'
import { useToast } from '@/components/ui/Toast'

// ─── Store buttons ────────────────────────────────────────────────────────────

const storeButtonClass =
  'inline-flex cursor-pointer items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-5 py-3 text-left transition-all duration-200 hover:border-white/25 hover:bg-white/15'

function AppStoreButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label="Download on the App Store" className={storeButtonClass}>
      <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
          d="M16.462 12.748c-.026-3.116 2.544-4.632 2.66-4.706-1.451-2.123-3.708-2.413-4.508-2.443-1.91-.194-3.742 1.134-4.712 1.134-.977 0-2.47-1.11-4.065-1.079-2.082.03-4.007 1.216-5.077 3.073C-1.426 12.624.09 18.534 1.8 21.748c.851 1.58 1.866 3.352 3.195 3.293 1.288-.053 1.773-.84 3.332-.84 1.557 0 2.004.84 3.362.814 1.386-.023 2.26-1.6 3.1-3.184a15.6 15.6 0 001.41-3.42c-.033-.015-2.703-1.045-2.737-4.163zM13.594 3.7C14.293 2.833 14.76 1.638 14.633.42c-1.042.044-2.322.7-3.048 1.549-.661.76-1.245 1.99-1.09 3.16 1.167.09 2.357-.597 3.099-1.429z"
          fill="white"
        />
      </svg>
      <div>
        <p className="mb-0.5 font-body text-[10px] leading-none text-white/60">Download on the</p>
        <p className="font-display text-[15px] font-bold leading-none text-white">App Store</p>
      </div>
    </button>
  )
}

function GooglePlayButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label="Get it on Google Play" className={storeButtonClass}>
      <svg width="22" height="24" viewBox="0 0 22 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M1.07 0.434C0.628 0.692 0.333 1.182 0.333 1.782v20.436c0 .6.295 1.09.737 1.348l.116.065 11.45-11.45v-.27L1.186 0.368l-.116.066z" fill="#4FC3F7" />
        <path d="M16.45 15.97l-3.814-3.814v-.27l3.817-3.817.086.049 4.52 2.568c1.29.732 1.29 1.933 0 2.666l-4.52 2.567-.09.051z" fill="#FFD54F" />
        <path d="M16.54 15.919L12.636 12 1.07 23.566c.426.45 1.127.506 1.923.057l13.547-7.704" fill="#F48FB1" />
        <path d="M16.54 8.081L2.993.377C2.197-.072 1.496-.016 1.07.434L12.636 12l3.904-3.919z" fill="#A5D6A7" />
      </svg>
      <div>
        <p className="mb-0.5 font-body text-[10px] leading-none text-white/60">Get it on</p>
        <p className="font-display text-[15px] font-bold leading-none text-white">Google Play</p>
      </div>
    </button>
  )
}

// ─── Phone visual ─────────────────────────────────────────────────────────────

function PhoneVisual({ isInView }: { isInView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
      className="relative mx-auto w-[200px]"
    >
      <div
        className="relative overflow-hidden rounded-[2.5rem] border-[5px] border-white/10"
        style={{
          height: 380,
          background: 'linear-gradient(160deg, #111827 0%, #0A0F1E 100%)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)',
        }}
      >
        <div className="flex items-center justify-between px-5 pb-2 pt-4">
          <span className="font-mono text-[10px] text-white/40">9:41</span>
          <div className="flex items-center gap-1" aria-hidden="true">
            {[3, 5, 7, 9].map((h) => (
              <div key={h} style={{ height: h, width: 2.5 }} className="rounded-sm bg-white/40" />
            ))}
          </div>
        </div>

        <div className="flex h-[calc(100%-40px)] flex-col items-center justify-center gap-6 px-6">
          <Logo size="md" theme="light" />

          <p className="text-center font-body text-xs leading-relaxed text-white/50">
            Banking built for
            <br />
            modern Nigeria
          </p>

          <div className="w-full">
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: '100%' } : {}}
                transition={{ duration: 2, ease: 'easeInOut', delay: 0.8 }}
                className="h-full rounded-full bg-gradient-to-r from-blue-accent to-mint"
              />
            </div>
            <p className="mt-2 text-center font-body text-[10px] text-white/30">Coming soon</p>
          </div>
        </div>
      </div>

      <div
        className="absolute -bottom-4 left-1/2 h-8 w-32 -translate-x-1/2 opacity-40 blur-xl"
        style={{ background: 'radial-gradient(ellipse, #0052FF, transparent)' }}
        aria-hidden="true"
      />
    </motion.div>
  )
}

// ─── Section shell ────────────────────────────────────────────────────────────

export function MobileAppSection() {
  const ref      = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { showToast } = useToast()

  return (
    <section className="section-padding bg-bg-subtle">
      <div className="container-main">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-3xl px-8 py-14 md:px-16 md:py-20"
          style={{ background: 'linear-gradient(145deg, #080D1A 0%, #0D1530 50%, #111827 100%)' }}
        >
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div
              className="absolute left-0 top-0 h-96 w-96 opacity-20"
              style={{ background: 'radial-gradient(circle, rgba(0,82,255,0.4), transparent 70%)' }}
            />
            <Guilloche className="absolute -bottom-40 -right-32 h-[560px] w-[560px] text-white opacity-[0.07]" />
          </div>

          <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

            {/* Copy and store buttons */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                <Smartphone size={13} className="text-white/50" aria-hidden="true" />
                <span className="font-body text-xs font-semibold uppercase tracking-wide text-white/50">
                  Mobile app
                </span>
              </div>

              <h2 className="mb-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-white md:text-4xl lg:text-5xl">
                Your bank. <span className="text-gradient">In your pocket.</span>
              </h2>

              <p className="mb-8 max-w-md font-body text-lg leading-relaxed text-white/50">
                The Moniq app brings everything to your fingertips. Send money, track
                spending, and grow your savings, anywhere, anytime.
              </p>

              <div className="mb-6 flex flex-col gap-3 sm:flex-row">
                <AppStoreButton onClick={() => showToast('The iOS app is coming soon')} />
                <GooglePlayButton onClick={() => showToast('The Android app is coming soon')} />
              </div>

              <p className="font-body text-sm text-white/40">Launching on iOS and Android</p>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-center">
              <PhoneVisual isInView={isInView} />
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  )
}
