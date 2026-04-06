// src/components/ui/ShopCard.tsx
'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import type { CoffeeShop } from '@/types'
import { PRICE_LABELS } from '@/types'

const VIBE_STYLES: Record<string, string> = {
  cozy:            'bg-amber-50  text-amber-800',
  aesthetic:       'bg-purple-50 text-purple-800',
  'work-friendly': 'bg-green-50  text-green-800',
  social:          'bg-blue-50   text-blue-800',
  outdoor:         'bg-lime-50   text-lime-800',
  malam:           'bg-indigo-50 text-indigo-800',
}

const VIBE_EMOJI: Record<string, string> = {
  cozy: '🌿', aesthetic: '✨', 'work-friendly': '💻',
  social: '👥', outdoor: '🌤️', malam: '🌙',
}

function CardImage({ src, alt }: { src: string | null; alt: string }) {
  const [error, setError] = useState(false)

  if (!src || error) {
    return (
      <div className="w-full h-card-hero bg-cream-dark flex items-center justify-center text-6xl">
        ☕
      </div>
    )
  }

  return (
    <div className="relative w-full h-card-hero bg-cream-dark">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 640px) 100vw, 600px"
        onError={() => setError(true)}
      />
    </div>
  )
}

interface Props {
  shop: CoffeeShop
  variant?: 'full' | 'small'
}

export function ShopCard({ shop, variant = 'full' }: Props) {
  if (variant === 'small') {
    return (
      <Link
        href={`/kafe/${shop.id}`}
        className="flex-shrink-0 w-[150px] rounded-[18px] overflow-hidden bg-white border border-espresso-100 block"
      >
        <SmallImage src={shop.image_url} alt={shop.name} />
        <div className="p-3">
          <p className="font-display text-sm text-espresso-800 leading-tight mb-0.5">{shop.name}</p>
          <p className="text-2xs text-espresso-400">📍 {shop.city}</p>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={`/kafe/${shop.id}`}
      className="block mx-4 mb-4 rounded-xl overflow-hidden bg-white border border-espresso-100 active:scale-[0.98] transition-transform"
    >
      <div className="relative">
        <CardImage src={shop.image_url} alt={shop.name} />
        {shop.featured && (
          <span className="absolute top-3 left-3 bg-espresso-800/75 backdrop-blur-sm text-cream text-2xs font-medium px-2.5 py-1 rounded-full">
            ⭐ Editor's Pick
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-1.5">
          <h3 className="font-display text-lg text-espresso-800 leading-tight">{shop.name}</h3>
        </div>
        <p className="text-xs text-espresso-400 mb-3">📍 {shop.address ?? shop.city}</p>

        <div className="flex flex-wrap gap-1.5">
          {shop.vibe_tags.slice(0, 2).map(tag => (
            <span
              key={tag}
              className={`text-2xs font-medium px-2.5 py-1 rounded-full ${VIBE_STYLES[tag] ?? 'bg-cream-dark text-espresso-500'}`}
            >
              {VIBE_EMOJI[tag]} {tag}
            </span>
          ))}
          {shop.price_range && (
            <span className="text-2xs font-medium px-2.5 py-1 rounded-full bg-cream-dark text-espresso-500">
              {PRICE_LABELS[shop.price_range]}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

function SmallImage({ src, alt }: { src: string | null; alt: string }) {
  const [error, setError] = useState(false)

  if (!src || error) {
    return (
      <div className="w-[150px] h-[120px] bg-cream-dark flex items-center justify-center text-4xl">
        ☕
      </div>
    )
  }

  return (
    <div className="relative w-[150px] h-[120px] bg-cream-dark">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="150px"
        onError={() => setError(true)}
      />
    </div>
  )
}