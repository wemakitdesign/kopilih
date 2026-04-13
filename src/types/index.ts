// src/types/index.ts

export type VibeTag =
  | 'cozy'
  | 'aesthetic'
  | 'work-friendly'
  | 'social'
  | 'outdoor'
  | 'malam'

export type PriceRange = 'budget' | 'mid' | 'premium'

export type ShopStatus = 'pending' | 'approved' | 'rejected'

export interface CoffeeShop {
  id: string
  name: string
  city: string
  address: string | null
  description: string | null
  image_url: string | null
  instagram_url: string | null
  maps_url: string | null
  vibe_tags: VibeTag[]
  price_range: PriceRange | null
  status: ShopStatus
  featured: boolean
  wifi: boolean | null
  power_outlets: boolean | null
  pet_friendly: boolean | null
  submitted_by: string | null
  created_at: string
  updated_at: string
}

// For the submission form — only fields the user fills in
export interface ShopSubmission {
  name: string
  city: string
  address?: string
  description?: string
  image_url?: string
  instagram_url?: string
  vibe_tags: VibeTag[]
  submitted_by?: string
}

// Filter state for the home feed
export interface ShopFilters {
  city?: string
  area?: string
  vibe?: VibeTag
}

export const CITIES = [
  'Jakarta',
  'Bandung',
  'Yogyakarta',
  'Bali',
  'Surabaya',
  'Medan',
  'Makassar',
  'Semarang',
] as const

export const VIBE_OPTIONS: { value: VibeTag; label: string; emoji: string }[] = [
  { value: 'cozy',         label: 'Cozy',          emoji: '🌿' },
  { value: 'aesthetic',    label: 'Aesthetic',      emoji: '✨' },
  { value: 'work-friendly',label: 'Work-Friendly',  emoji: '💻' },
  { value: 'social',       label: 'Social',         emoji: '👥' },
  { value: 'outdoor',      label: 'Outdoor',        emoji: '🌤️' },
  { value: 'malam',        label: 'Malam',          emoji: '🌙' },
]

export const PRICE_LABELS: Record<PriceRange, string> = {
  budget:  'Rp 10–25K',
  mid:     'Rp 25–60K',
  premium: 'Rp 60K+',
}
