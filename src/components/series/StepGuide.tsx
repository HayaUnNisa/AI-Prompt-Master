import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import type { GuideStep } from '../../data/seriesGuides'

function CopyPrompt({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard blocked — user can still select the text */
    }
  }
  return (
    <div className="mt-5 rounded-xl border border-border-bright bg-lavender overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border-bright">
        <span className="text-[11px] uppercase tracking-[0.14em] text-accent-dark">Prompt to use</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 text-[12.5px] text-ink-2 hover:text-ink"
          aria-label="Copy prompt"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="px-4 py-3.5 font-mono text-[13px] leading-relaxed text-ink whitespace-pre-wrap break-words">{text}</pre>
    </div>
  )
}

/** The full, detailed version of a day's steps. */
export default function StepGuide({ steps }: { steps: GuideStep[] }) {
  return (
    <ol className="border-t border-border">
      {steps.map((s, i) => (
        <li key={i} className="grid grid-cols-[2.75rem_1fr] gap-3 py-8 border-b border-border">
          <span className="font-display text-[2.1rem] text-accent leading-none">{i + 1}</span>
          <div>
            <h3 className="font-display text-[1.65rem] leading-tight text-ink mb-3">{s.title}</h3>
            <p className="text-[16px] leading-[1.75] text-ink-2">{s.body}</p>
            {s.example && (
              <p className="mt-4 text-[15px] leading-relaxed text-ink-2 pl-4 border-l-2 border-accent-light">
                <span className="text-ink font-medium">Example: </span>
                {s.example}
              </p>
            )}
            {s.prompt && <CopyPrompt text={s.prompt} />}
            {s.avoid && (
              <p className="mt-4 text-[14.5px] leading-relaxed text-ink-2">
                <span className="text-red-600 font-medium">Avoid: </span>
                {s.avoid}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
