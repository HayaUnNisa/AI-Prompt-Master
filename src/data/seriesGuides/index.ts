import { days01to10 } from './days01to10'
import { days11to20 } from './days11to20'
import { days21to30 } from './days21to30'
import type { GuideMap, GuideStep } from './types'

export type { GuideStep }

/** Full, detailed steps for each series day (the Reels give the short version). */
export const seriesGuides: GuideMap = { ...days01to10, ...days11to20, ...days21to30 }
