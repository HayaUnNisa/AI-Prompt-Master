// Cookie consent for Aicadmia.
// Essential storage (sign-in, series progress, certificate name) is always allowed.
// Analytics (Vercel Analytics) and advertising (Monetag) only run after the visitor agrees.

export interface Consent {
  analytics: boolean
  ads: boolean
  /** ISO date the choice was made */
  date: string
}

const KEY = 'aicadmia-consent-v1'
const CHANGE = 'aicadmia-consent-change'
const OPEN = 'aicadmia-open-cookie-settings'

/** Monetag In-Page Push zone (corner banner) */
const MONETAG_ZONE = '12326728'
const MONETAG_SRC = 'https://nap5k.com/tag.min.js'

export function getConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Consent) : null
  } catch {
    return null
  }
}

export function setConsent(choice: { analytics: boolean; ads: boolean }) {
  const previous = getConsent()
  const next: Consent = { ...choice, date: new Date().toISOString() }
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* storage unavailable: the choice lasts for this visit only */
  }
  window.dispatchEvent(new CustomEvent(CHANGE, { detail: next }))

  // A loaded ad script can't be unloaded, so withdrawing ad consent reloads the page.
  if (previous?.ads && !next.ads) window.location.reload()
  else applyConsent(next)
}

export function onConsentChange(cb: (c: Consent) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<Consent>).detail)
  window.addEventListener(CHANGE, handler)
  return () => window.removeEventListener(CHANGE, handler)
}

/** Lets any link or button (e.g. the footer) open the cookie settings panel. */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN))
}

export function onOpenCookieSettings(cb: () => void) {
  window.addEventListener(OPEN, cb)
  return () => window.removeEventListener(OPEN, cb)
}

let adsLoaded = false

function loadMonetag() {
  if (adsLoaded) return
  adsLoaded = true
  const s = document.createElement('script')
  s.dataset.zone = MONETAG_ZONE
  s.src = MONETAG_SRC
  s.async = true
  document.body.appendChild(s)
}

/** Loads the third-party scripts the visitor has agreed to. */
export function applyConsent(c: Consent | null = getConsent()) {
  if (c?.ads) loadMonetag()
}
