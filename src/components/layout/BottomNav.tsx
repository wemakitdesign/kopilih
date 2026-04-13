'use client'
// src/components/layout/BottomNav.tsx
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useState } from 'react'
import { AuthModal } from '@/components/ui/AuthModal'

export function BottomNav() {
  const pathname = usePathname()
  const { user, signOut } = useAuth()
  const [showAuth, setShowAuth] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const avatar = user?.user_metadata?.avatar_url
  const name = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'
  const initials = name.slice(0, 2).toUpperCase()

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto h-bottom-nav bg-cream border-t border-espresso-100 flex items-center justify-around px-2 pb-safe-bottom z-50">

        {/* Discover */}
        <Link
          href="/"
          className="flex flex-col items-center gap-1 px-6 py-2 rounded-xl"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
            stroke={pathname === '/' ? '#1A0F0A' : '#8A7060'}
            strokeWidth="1.5" strokeLinecap="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <span className={`text-2xs font-medium ${pathname === '/' ? 'text-espresso-800' : 'text-espresso-400'}`}>
            Discover
          </span>
        </Link>

        {/* Submit */}
        <Link
          href="/submit"
          className="flex flex-col items-center gap-1 px-6 py-2 rounded-xl"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
            stroke={pathname === '/submit' ? '#1A0F0A' : '#8A7060'}
            strokeWidth="1.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="16"/>
            <line x1="8" y1="12" x2="16" y2="12"/>
          </svg>
          <span className={`text-2xs font-medium ${pathname === '/submit' ? 'text-espresso-800' : 'text-espresso-400'}`}>
            Submit
          </span>
        </Link>

        {/* Profile / Login */}
        {user ? (
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex flex-col items-center gap-1 px-6 py-2 rounded-xl relative"
          >
            {avatar ? (
              <img src={avatar} alt={name} className="w-6 h-6 rounded-full object-cover" />
            ) : (
              <div style={{
                width: '22px', height: '22px', borderRadius: '50%',
                background: '#C9A882', display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: '9px', fontWeight: 600, color: 'white',
              }}>
                {initials}
              </div>
            )}
            <span className="text-2xs font-medium text-espresso-800">Profil</span>

            {/* User menu */}
            {showUserMenu && (
              <div style={{
                position: 'absolute', bottom: '72px', right: 0,
                background: 'white', borderRadius: '14px',
                border: '0.5px solid #E8D5C4', padding: '8px',
                minWidth: '160px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              }}>
                <p style={{ fontSize: '13px', fontWeight: 500, color: '#1A0F0A', padding: '8px 12px' }}>
                  {name}
                </p>
                <p style={{ fontSize: '11px', color: '#8A7060', padding: '0 12px 8px' }}>
                  {user.email}
                </p>
                <div style={{ height: '1px', background: '#F0EAE0', margin: '4px 0' }} />
                <button
                  onClick={signOut}
                  style={{
                    width: '100%', padding: '10px 12px', textAlign: 'left',
                    background: 'none', border: 'none', fontSize: '13px',
                    color: '#A32D2D', cursor: 'pointer', borderRadius: '8px',
                    fontFamily: 'inherit',
                  }}
                >
                  Keluar
                </button>
              </div>
            )}
          </button>
        ) : (
          <button
            onClick={() => setShowAuth(true)}
            className="flex flex-col items-center gap-1 px-6 py-2 rounded-xl"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
              stroke="#8A7060" strokeWidth="1.5" strokeLinecap="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <span className="text-2xs font-medium text-espresso-400">Masuk</span>
          </button>
        )}
      </nav>

      <AuthModal
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
        redirectMessage="Masuk untuk submit kafe atau menulis review."
      />
    </>
  )
}