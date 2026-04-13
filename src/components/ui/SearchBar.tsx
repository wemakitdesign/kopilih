'use client'
// src/components/ui/SearchBar.tsx
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface SearchResult {
  id: string
  name: string
  city: string
  area: string | null
  image_url: string | null
  vibe_tags: string[]
}

export function SearchBar() {
  const router = useRouter()
  const [expanded, setExpanded] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const debounceRef = useRef<NodeJS.Timeout>()

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        handleClose()
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  // Focus input when expanded
  useEffect(() => {
    if (expanded) inputRef.current?.focus()
  }, [expanded])

  // Debounce search
  useEffect(() => {
    if (!query || query.length < 2) {
      setResults([])
      return
    }

    clearTimeout(debounceRef.current)
    setLoading(true)

    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
        const data = await res.json()
        setResults(data)
      } catch {
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 300)

    return () => clearTimeout(debounceRef.current)
  }, [query])

  function handleClose() {
    setExpanded(false)
    setQuery('')
    setResults([])
  }

  function handleSelect(id: string) {
    handleClose()
    router.push(`/kafe/${id}`)
  }

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      {/* Search icon button — collapsed state */}
      {!expanded ? (
        <button
          onClick={() => setExpanded(true)}
          style={{
            width: '36px', height: '36px',
            borderRadius: '50%',
            background: '#F0EAE0',
            border: '0.5px solid rgba(26,15,10,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2C1810" strokeWidth="1.5" strokeLinecap="round">
            <circle cx="11" cy="11" r="7"/>
            <line x1="16.5" y1="16.5" x2="22" y2="22"/>
          </svg>
        </button>
      ) : (
        /* Expanded search bar */
        <div style={{
          position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '100%', maxWidth: '430px',
          background: '#FAF7F2',
          zIndex: 50,
          borderBottom: '0.5px solid rgba(26,15,10,0.08)',
          padding: '12px 16px',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            background: 'white',
            borderRadius: '14px',
            border: '1px solid #C9A882',
            padding: '0 14px',
            height: '44px',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8A7060" strokeWidth="1.5" strokeLinecap="round" style={{ flexShrink: 0 }}>
              <circle cx="11" cy="11" r="7"/>
              <line x1="16.5" y1="16.5" x2="22" y2="22"/>
            </svg>

            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Cari nama kafe atau kota..."
              style={{
                flex: 1, border: 'none', outline: 'none',
                fontSize: '14px', color: '#1A0F0A',
                background: 'transparent', fontFamily: 'inherit',
              }}
            />

            {loading && (
              <div style={{
                width: '16px', height: '16px',
                border: '2px solid #E8D5C4',
                borderTop: '2px solid #C9A882',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite',
                flexShrink: 0,
              }} />
            )}

            <button
              onClick={handleClose}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#8A7060', fontSize: '18px', padding: '0',
                display: 'flex', alignItems: 'center', flexShrink: 0,
              }}
            >
              ✕
            </button>
          </div>

          {/* Results dropdown */}
          {(results.length > 0 || (query.length >= 2 && !loading)) && (
            <div style={{
              marginTop: '8px',
              background: 'white',
              borderRadius: '14px',
              border: '0.5px solid #E8D5C4',
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            }}>
              {results.length === 0 ? (
                <div style={{ padding: '20px', textAlign: 'center', color: '#8A7060', fontSize: '14px' }}>
                  Tidak ditemukan untuk "{query}"
                </div>
              ) : (
                results.map((r, i) => (
                  <button
                    key={r.id}
                    onClick={() => handleSelect(r.id)}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center',
                      gap: '12px', padding: '12px 16px',
                      background: 'none', border: 'none', cursor: 'pointer',
                      borderTop: i > 0 ? '0.5px solid #F0EAE0' : 'none',
                      textAlign: 'left',
                    }}
                  >
                    {/* Thumbnail */}
                    <div style={{
                      width: '44px', height: '44px', borderRadius: '10px',
                      background: '#F0EAE0', flexShrink: 0, overflow: 'hidden',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {r.image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={r.image_url} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <span style={{ fontSize: '20px' }}>☕</span>
                      )}
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{
                        fontSize: '14px', fontWeight: 500, color: '#1A0F0A',
                        margin: 0, fontFamily: 'Georgia, serif',
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                      }}>
                        {r.name}
                      </p>
                      <p style={{ fontSize: '12px', color: '#8A7060', margin: 0 }}>
                        📍 {r.area ?? r.city}
                      </p>
                    </div>

                    {/* Arrow */}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A882" strokeWidth="2" strokeLinecap="round" style={{ flexShrink: 0 }}>
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}