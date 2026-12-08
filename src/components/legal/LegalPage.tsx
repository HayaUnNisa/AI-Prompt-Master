import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export const CONTACT_EMAIL = 'aicadmia.a@gmail.com'
export const LEGAL_UPDATED = '8 December 2026'

export interface LegalSection {
  title: string
  body: React.ReactNode
}

interface LegalPageProps {
  eyebrow?: string
  title: string
  intro: React.ReactNode
  sections: LegalSection[]
  docTitle: string
}

const others = [
  { to: '/privacy-policy', label: 'Privacy policy' },
  { to: '/cookie-policy', label: 'Cookie policy' },
  { to: '/terms', label: 'Terms of use' },
]

/** Shared layout for the privacy, cookie and terms pages. */
export default function LegalPage({ eyebrow = 'Legal', title, intro, sections, docTitle }: LegalPageProps) {
  useEffect(() => {
    document.title = `${docTitle} — Aicadmia`
  }, [docTitle])

  return (
    <div className="pt-32 sm:pt-36 pb-24">
      <div className="container-wide section-padding">
        <div className="grid lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-3 lg:sticky lg:top-32 self-start">
            <p className="eyebrow mb-4">{eyebrow}</p>
            <nav className="flex lg:flex-col gap-x-5 gap-y-2 flex-wrap">
              {others.map((o) => (
                <Link key={o.to} to={o.to} className="text-[14px] text-ink-2 hover:text-ink">
                  {o.label}
                </Link>
              ))}
            </nav>
          </aside>

          <article className="lg:col-span-8 lg:col-start-5">
            <h1 className="font-display text-[3rem] sm:text-6xl leading-[0.98] text-ink">{title}</h1>
            <p className="mt-4 text-[13px] text-ink-muted">Last updated: {LEGAL_UPDATED}</p>
            <div className="mt-8 text-[16.5px] leading-[1.75] text-ink-2 pb-10 border-b border-border">{intro}</div>

            <ol className="mt-4">
              {sections.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-3 py-8 border-b border-border">
                  <span className="font-display text-2xl text-accent leading-none pt-1">{i + 1}</span>
                  <div>
                    <h2 className="font-display text-[1.75rem] leading-tight text-ink mb-3">{s.title}</h2>
                    <div className="legal-body text-[15.5px] leading-[1.75] text-ink-2 space-y-3">{s.body}</div>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-10 text-[14.5px] text-ink-2">
              Questions? Email{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent-dark underline underline-offset-2">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </article>
        </div>
      </div>
    </div>
  )
}
