export interface GuideStep {
  /** Short step name — what the Reel says out loud */
  title: string
  /** The full how-to: what to actually do, in plain words */
  body: string
  /** A concrete example */
  example?: string
  /** A ready-to-copy AI prompt for this step */
  prompt?: string
  /** The common mistake to avoid at this step */
  avoid?: string
}

export type GuideMap = Record<number, GuideStep[]>
