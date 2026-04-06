// src/components/ui/FilterBar.tsx
'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import type { ShopFilters, VibeTag } from '@/types'

interface Props {
  cities: string[]
  vibes: { value: VibeTag; label: string; emoji: string }[]
  currentFilters: ShopFilters
}

export function FilterBar({ cities, vibes, currentFilters }: Props) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function setFilter(key: 'city' | 'vibe', value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (params.get(key) === value) {
      params.delete(key)           // toggle off
    } else {
      params.set(key, value)
    }
    router.push(`/?${params.toString()}`)
  }

  function clearAll() {
    router.push('/')
  }

  const hasFilter = currentFilters.city || currentFilters.vibe

  return (
    <div className="space-y-2">
      {/* City row */}
      <div className="flex gap-2 overflow-x-auto pb-0.5 scrollbar-hide">
        <button
          onClick={clearAll}
          className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
            !hasFilter
              ? 'bg-espresso-800 text-cream border-espresso-800'
              : 'bg-white text-espresso-400 border-espresso-100'
          }`}
        >
          Semua
        </button>
        {cities.map(city => (
          <button
            key={city}
            onClick={() => setFilter('city', city)}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              currentFilters.city === city
                ? 'bg-espresso-800 text-cream border-espresso-800'
                : 'bg-white text-espresso-400 border-espresso-100'
            }`}
          >
            {city}
          </button>
        ))}
      </div>

      {/* Vibe row */}
      <div className="flex gap-2 overflow-x-auto pb-0.5 scrollbar-hide">
        {vibes.map(({ value, label, emoji }) => (
          <button
            key={value}
            onClick={() => setFilter('vibe', value)}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              currentFilters.vibe === value
                ? 'bg-espresso-800 text-cream border-espresso-800'
                : 'bg-white text-espresso-400 border-espresso-100'
            }`}
          >
            {emoji} {label}
          </button>
        ))}
      </div>
    </div>
  )
}
