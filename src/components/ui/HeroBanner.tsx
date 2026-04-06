'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { CoffeeShop } from '@/types'
import { PRICE_LABELS } from '@/types'

const VIBE_EMOJI: Record<string, string> = {
  cozy: '🌿', aesthetic: '✨', 'work-friendly': '💻',
  social: '👥', outdoor: '🌤️', malam: '🌙',
}

interface Props {
  shops: CoffeeShop[]
}

export function HeroBanner({ shops }: Props) {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({})
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const touchStartX = useRef<number | null>(null)

  if (!shops.length) return null

  function goTo(index: number) {
    if (isAnimating || index === current) return
    setIsAnimating(true)
    setCurrent(index)
    setTimeout(() => setIsAnimating(false), 400)
    resetTimer()
  }

  function next() {
    goTo((current + 1) % shops.length)
  }

  function prev() {
    goTo((current - 1 + shops.length) % shops.length)
  }

  function resetTimer() {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(next, 4500)
  }

  useEffect(() => {
    if (shops.length <= 1) return
    resetTimer()
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [shops.length])

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 40) {
      diff > 0 ? next() : prev()
    }
    touchStartX.current = null
  }

  const shop = shops[current]

  return (
    <div className="relative w-full overflow-hidden" style={{ height: '320px' }}>
      {/* Slides */}
      {shops.map((s, i) => (
        <Link
          key={s.id}
          href={`/kafe/${s.id}`}
          className="absolute inset-0 block"
          style={{
            opacity: i === current ? 1 : 0,
            transition: 'opacity 0.5s ease',
            pointerEvents: i === current ? 'auto' : 'none',
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Image */}
          <div className="absolute inset-0 bg-espresso-200">
            {s.image_url && !imgErrors[i] ? (
              <Image
                src={s.image_url}
                alt={s.name}
                fill
                className="object-cover"
                priority={i === 0}
                sizes="(max-width: 430px) 100vw, 430px"
                onError={() => setImgErrors(prev => ({ ...prev, [i]: true }))}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-7xl bg-espresso-100">
                ☕
              </div>
            )}
          </div>

          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, rgba(26,15,10,0.85) 0%, rgba(26,15,10,0.2) 50%, transparent 100%)',
            }}
          />

          {/* Content overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-5 pb-4">
            {/* Featured badge */}
            <div className="flex items-center gap-2 mb-2">
              <span style={{
                fontSize: '10px', fontWeight: 600, letterSpacing: '1.5px',
                color: '#C9A882', textTransform: 'uppercase',
              }}>
                ⭐ Featured
              </span>
            </div>

            {/* Name */}
            <h2 style={{
              fontFamily: 'Georgia, serif',
              fontSize: '24px',
              fontWeight: 600,
              color: 'white',
              lineHeight: 1.2,
              marginBottom: '6px',
            }}>
              {s.name}
            </h2>

            {/* City + tags row */}
            <div className="flex items-center gap-2 flex-wrap">
              <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>
                📍 {s.address ?? s.city}
              </span>
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '10px' }}>•</span>
              {s.vibe_tags.slice(0, 2).map(tag => (
                <span key={tag} style={{
                  fontSize: '11px', fontWeight: 500,
                  color: 'rgba(255,255,255,0.85)',
                  background: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(8px)',
                  padding: '2px 10px',
                  borderRadius: '20px',
                  border: '0.5px solid rgba(255,255,255,0.2)',
                }}>
                  {VIBE_EMOJI[tag]} {tag}
                </span>
              ))}
              {s.price_range && (
                <span style={{
                  fontSize: '11px', fontWeight: 500,
                  color: 'rgba(255,255,255,0.85)',
                  background: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(8px)',
                  padding: '2px 10px',
                  borderRadius: '20px',
                  border: '0.5px solid rgba(255,255,255,0.2)',
                }}>
                  {PRICE_LABELS[s.price_range]}
                </span>
              )}
            </div>
          </div>
        </Link>
      ))}

      {/* Dot indicators */}
      {shops.length > 1 && (
        <div className="absolute bottom-4 right-5 flex gap-1.5 z-10">
          {shops.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.preventDefault(); goTo(i) }}
              style={{
                width: i === current ? '20px' : '6px',
                height: '6px',
                borderRadius: '3px',
                background: i === current ? '#C9A882' : 'rgba(255,255,255,0.4)',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
      )}

      {/* Arrow buttons — only show if 2+ slides */}
      {shops.length > 1 && (
        <>
          <button
            onClick={(e) => { e.preventDefault(); prev() }}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(8px)',
              border: '0.5px solid rgba(255,255,255,0.2)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <button
            onClick={(e) => { e.preventDefault(); next() }}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(8px)',
              border: '0.5px solid rgba(255,255,255,0.2)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </>
      )}
    </div>
  )
}
