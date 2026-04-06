// src/app/page.tsx
import { Suspense } from 'react'
import Image from 'next/image'
import { getApprovedShops } from '@/lib/supabase'
import { ShopCard } from '@/components/ui/ShopCard'
import { HeroBanner } from '@/components/ui/HeroBanner'
import { BottomNav } from '@/components/layout/BottomNav'
import { FilterBar } from '@/components/ui/FilterBar'
import type { ShopFilters, VibeTag } from '@/types'
import { CITIES, VIBE_OPTIONS } from '@/types'

export const revalidate = 0

interface PageProps {
  searchParams: { city?: string; vibe?: string }
}

export default async function HomePage({ searchParams }: PageProps) {
  const filters: ShopFilters = {
    city: searchParams.city,
    vibe: searchParams.vibe as VibeTag | undefined,
  }

  const shops = await getApprovedShops(filters)
  const featured = shops.filter(s => s.featured)
  const rest = shops.filter(s => !s.featured)

  const hasFilters = filters.city || filters.vibe
  const showBanner = !hasFilters && featured.length > 0

  return (
    <div className="flex flex-col min-h-screen">

      {/* Top nav */}
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm px-5 pt-4 pb-3 border-b border-espresso-100">
        <div className="flex items-center justify-between mb-3">
          <Image
            src="/kopilih-logo.svg"
            alt="Kopilih"
            width={110}
            height={40}
            priority
          />
          <div className="w-9 h-9 rounded-full bg-cream-dark flex items-center justify-center border border-espresso-100">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2C1810" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="7"/>
              <line x1="16.5" y1="16.5" x2="22" y2="22"/>
            </svg>
          </div>
        </div>

        <Suspense>
          <FilterBar
            cities={CITIES as unknown as string[]}
            vibes={VIBE_OPTIONS}
            currentFilters={filters}
          />
        </Suspense>
      </header>

      {/* Hero banner */}
      {showBanner && <HeroBanner shops={featured} />}

      {/* Feed */}
      <div className="flex-1 pb-bottom-nav pt-3">
        {shops.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3 px-8 text-center">
            <span className="text-5xl">🔍</span>
            <p className="font-display text-lg text-espresso-700">Belum ada kafe</p>
            <p className="text-sm text-espresso-400">Coba filter lain, atau jadilah yang pertama submit!</p>
          </div>
        ) : (
          <>
            {showBanner && rest.length > 0 && (
              <p className="px-5 pb-2 text-2xs font-medium text-espresso-400 tracking-widest uppercase">
                Semua kafe
              </p>
            )}

            {hasFilters && featured.length > 0 && (
              <>
                <p className="px-5 pb-1 text-2xs font-medium text-espresso-400 tracking-widest uppercase">
                  Featured
                </p>
                {featured.map(shop => (
                  <ShopCard key={shop.id} shop={shop} variant="full" />
                ))}
                {rest.length > 0 && (
                  <p className="px-5 pt-2 pb-1 text-2xs font-medium text-espresso-400 tracking-widest uppercase">
                    Semua kafe
                  </p>
                )}
              </>
            )}

            {rest.map(shop => (
              <ShopCard key={shop.id} shop={shop} variant="full" />
            ))}

            {showBanner && rest.length === 0 && (
              <p className="text-center text-sm text-espresso-400 py-8">
                Belum ada kafe lain. <br/>Submit kafe favoritmu! ☕
              </p>
            )}
          </>
        )}
      </div>

      <BottomNav />
    </div>
  )
}