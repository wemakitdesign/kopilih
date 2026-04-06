// src/app/kafe/[id]/page.tsx
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getShopById } from '@/lib/supabase'
import { PRICE_LABELS } from '@/types'

interface Props {
  params: { id: string }
}

const VIBE_STYLES: Record<string, string> = {
  cozy:           'bg-amber-50  text-amber-800',
  aesthetic:      'bg-purple-50 text-purple-800',
  'work-friendly':'bg-green-50  text-green-800',
  social:         'bg-blue-50   text-blue-800',
  outdoor:        'bg-lime-50   text-lime-800',
  malam:          'bg-indigo-50 text-indigo-800',
}

const VIBE_EMOJI: Record<string, string> = {
  cozy: '🌿', aesthetic: '✨', 'work-friendly': '💻',
  social: '👥', outdoor: '🌤️', malam: '🌙',
}

export default async function KafePage({ params }: Props) {
  const shop = await getShopById(params.id)
  if (!shop) notFound()

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      {/* Hero image */}
      <div className="relative w-full h-detail-hero flex-shrink-0 bg-cream-dark">
        {shop.image_url ? (
          <Image
            src={shop.image_url}
            alt={shop.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 430px) 100vw, 430px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-7xl">☕</div>
        )}

        {/* Gradient overlay at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Back button */}
        <Link
          href="/"
          className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm flex items-center justify-center border border-black/10"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A0F0A" strokeWidth="2" strokeLinecap="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </Link>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pt-5 pb-32">
        <h1 className="font-display text-3xl text-espresso-800 mb-1">{shop.name}</h1>
        <p className="text-sm text-espresso-400 flex items-center gap-1 mb-4">
          📍 {shop.address ?? shop.city}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {shop.vibe_tags.map(tag => (
            <span key={tag} className={`text-xs font-medium px-3 py-1.5 rounded-full ${VIBE_STYLES[tag] ?? 'bg-cream-dark text-espresso-500'}`}>
              {VIBE_EMOJI[tag]} {tag}
            </span>
          ))}
          {shop.price_range && (
            <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-cream-dark text-espresso-500">
              {PRICE_LABELS[shop.price_range]}
            </span>
          )}
        </div>

        {/* Description */}
        {shop.description && (
          <p className="text-sm text-espresso-700 leading-relaxed mb-5 opacity-80">
            {shop.description}
          </p>
        )}

        {/* Info grid */}
        <div className="bg-cream-dark rounded-xl p-4 mb-5 space-y-3">
          {shop.wifi !== null && (
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium text-espresso-400">Wi-Fi</span>
              <span className="text-sm font-medium text-espresso-700">{shop.wifi ? '✓ Tersedia' : '✗ Tidak ada'}</span>
            </div>
          )}
          {shop.power_outlets !== null && (
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium text-espresso-400">Colokan</span>
              <span className="text-sm font-medium text-espresso-700">{shop.power_outlets ? '✓ Tersedia' : '✗ Tidak ada'}</span>
            </div>
          )}
          {shop.pet_friendly !== null && (
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium text-espresso-400">Pet friendly</span>
              <span className="text-sm font-medium text-espresso-700">{shop.pet_friendly ? '✓ Ya' : '✗ Tidak'}</span>
            </div>
          )}
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-espresso-400">Kota</span>
            <span className="text-sm font-medium text-espresso-700">{shop.city}</span>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex gap-3">
          {shop.maps_url ? (
            <a
              href={shop.maps_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3.5 bg-espresso-800 text-cream text-sm font-medium rounded-xl text-center"
            >
              🗺️ Buka di Google Maps
            </a>
          ) : (
            <a
              href={`https://www.google.com/maps/search/${encodeURIComponent(shop.name + ' ' + shop.city)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3.5 bg-espresso-800 text-cream text-sm font-medium rounded-xl text-center"
            >
              🗺️ Cari di Google Maps
            </a>
          )}

          {shop.instagram_url && (
            <a
              href={shop.instagram_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3.5 bg-cream-dark border border-espresso-100 text-espresso-800 text-sm font-medium rounded-xl text-center"
            >
              📸 Instagram
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
