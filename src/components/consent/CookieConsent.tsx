import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import { X } from 'lucide-react'
import {
  applyConsent,
  getConsent,
  onConsentChange,
  onOpenCookieSettings,
  setConsent,
  type Consent,
} from '../../lib/consent'

function Toggle({
  checked,
  onChange,
  disabled,
  label,
}: {
  checked: boolean
  onChange?: (v: boolean) => void
  disabled?: boolean
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative shrink-0 w-11 h-6 rounded-full transition-colors ${
        checked ? 'bg-accent' : 'bg-border-bright'
      } ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-surface shadow transition-transform ${
          checked ? 'translate-x-5' : ''
        }`}
      />
    </button>
  )
}

const rows = [
  {
    key: 'essential' as const,
    title: 'Essential',
    text: 'Keeps you signed in and remembers your series progress, quiz answers and certificate name. The site doesn’t work properly without these.',
  },
  {
    key: 'analytics' as const,
    title: 'Analytics',
    text: 'Anonymous page-visit counts (Vercel Analytics) so we can see which pages are useful. No ads, no profile of you.',
  },
  {
    key: 'ads' as const,
    title: 'Advertising',
    text: 'Lets our ad partner (Monetag) show a small corner ad. Ad partners may use cookies and similar technology to choose and measure ads. Ads keep Aicadmia free.',
  },
]

/**
 * Cookie banner + "Manage cookies" panel.
 * Also mounts Vercel Analytics only when analytics consent is given,
 * and loads the Monetag ad script only when advertising consent is given.
 */
export default function CookieConsent() {
  const [consent, setLocal] = useState<Consent | null>(() => getConsent())
  const [panel, setPanel] = useState(false)
  const [draft, setDraft] = useState({ analytics: consent?.analytics ?? false, ads: consent?.ads ?? false })

  useEffect(() => {
    applyConsent(consent)
    const off1 = onConsentChange((c) => setLocal(c))
    const off2 = onOpenCookieSettings(() => {
      const c = getConsent()
      setDraft({ analytics: c?.analytics ?? false, ads: c?.ads ?? false })
      setPanel(true)
    })
    return () => {
      off1()
      off2()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const choose = (analytics: boolean, ads: boolean) => {
    setConsent({ analytics, ads })
    setPanel(false)
  }

  const showBanner = !consent && !panel

  return (
    <>
      {consent?.analytics && <Analytics />}

      <AnimatePresence>
        {showBanner && (
          <motion.div
            role="dialog"
            aria-label="Cookie choices"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed z-[60] bottom-4 left-4 right-4 sm:right-auto sm:max-w-[420px] bg-surface border border-border rounded-2xl shadow-card-hover p-5"
          >
            <p className="font-display text-[1.5rem] leading-tight text-ink mb-2">A quick note on cookies</p>
            <p className="text-[13.5px] leading-relaxed text-ink-2 mb-4">
              We use essential storage to keep the site working. With your OK, we’d also like to count visits and show a small
              ad that keeps Aicadmia free.{' '}
              <Link to="/cookie-policy" className="text-accent-dark underline underline-offset-2">
                Cookie policy
              </Link>
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => choose(true, true)} className="btn-primary !py-2.5 !px-5">
                Accept all
              </button>
              <button type="button" onClick={() => choose(false, false)} className="btn-secondary !py-2.5 !px-5">
                Reject
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraft({ analytics: false, ads: false })
                  setPanel(true)
                }}
                className="px-3 py-2.5 text-[13.5px] text-ink-2 hover:text-ink underline underline-offset-2"
              >
                Manage
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {panel && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-ink/40 p-0 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => consent && setPanel(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Manage cookies"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-[520px] max-h-[90vh] overflow-y-auto bg-surface rounded-t-2xl sm:rounded-2xl border border-border p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <p className="font-display text-[1.9rem] leading-tight text-ink">Manage cookies</p>
                {consent && (
                  <button type="button" onClick={() => setPanel(false)} aria-label="Close" className="p-1 -mr-1 text-ink-muted hover:text-ink">
                    <X size={20} />
                  </button>
                )}
              </div>
              <p className="text-[13.5px] text-ink-2 leading-relaxed mb-5">
                Choose what Aicadmia may use. You can change this anytime from “Cookie settings” at the bottom of every page.
              </p>

              <ul className="border-t border-border">
                {rows.map((r) => {
                  const checked = r.key === 'essential' ? true : draft[r.key]
                  return (
                    <li key={r.key} className="flex gap-4 py-4 border-b border-border">
                      <div className="flex-1">
                        <p className="text-[14.5px] text-ink font-medium mb-1">
                          {r.title}
                          {r.key === 'essential' && <span className="ml-2 text-[11.5px] font-normal text-ink-muted">Always on</span>}
                        </p>
                        <p className="text-[13px] text-ink-2 leading-relaxed">{r.text}</p>
                      </div>
                      <Toggle
                        label={r.title}
                        checked={checked}
                        disabled={r.key === 'essential'}
                        onChange={(v) => r.key !== 'essential' && setDraft({ ...draft, [r.key]: v })}
                      />
                    </li>
                  )
                })}
              </ul>

              <div className="flex flex-wrap gap-2 mt-5">
                <button type="button" onClick={() => choose(draft.analytics, draft.ads)} className="btn-primary !py-2.5 !px-5">
                  Save choices
                </button>
                <button type="button" onClick={() => choose(true, true)} className="btn-secondary !py-2.5 !px-5">
                  Accept all
                </button>
                <button type="button" onClick={() => choose(false, false)} className="px-3 py-2.5 text-[13.5px] text-ink-2 hover:text-ink underline underline-offset-2">
                  Reject all
                </button>
              </div>
              <p className="mt-4 text-[12px] text-ink-muted">
                Read the full <Link to="/cookie-policy" onClick={() => setPanel(false)} className="underline">cookie policy</Link>.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
