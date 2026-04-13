'use client'
// src/components/ui/AuthModal.tsx
import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

interface Props {
  isOpen: boolean
  onClose: () => void
  redirectMessage?: string
}

type Mode = 'login' | 'register'
type Status = 'idle' | 'loading' | 'success' | 'error'

export function AuthModal({ isOpen, onClose, redirectMessage }: Props) {
  const [mode, setMode] = useState<Mode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  if (!isOpen) return null

  async function handleGoogleLogin() {
    setStatus('loading')
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    if (error) {
      setErrorMsg(error.message)
      setStatus('error')
    }
  }

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    if (mode === 'register') {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name },
        },
      })
      if (error) {
        setErrorMsg(error.message)
        setStatus('error')
      } else {
        setStatus('success')
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        setErrorMsg('Email atau password salah.')
        setStatus('error')
      } else {
        onClose()
      }
    }
  }

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        background: 'rgba(26,15,10,0.6)',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div style={{
        width: '100%', maxWidth: '430px',
        background: '#FAF7F2',
        borderRadius: '24px 24px 0 0',
        padding: '24px 24px 40px',
      }}>
        {/* Handle bar */}
        <div style={{
          width: '40px', height: '4px', borderRadius: '2px',
          background: '#E8D5C4', margin: '0 auto 20px',
        }} />

        {/* Logo */}
        <img src="/kopilih-logo.svg" alt="Kopilih" style={{ height: '32px', marginBottom: '8px' }} />

        {redirectMessage && (
          <p style={{ fontSize: '13px', color: '#8A7060', marginBottom: '20px', lineHeight: 1.5 }}>
            {redirectMessage}
          </p>
        )}

        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>📧</div>
            <p style={{ fontFamily: 'Georgia, serif', fontSize: '18px', color: '#1A0F0A', marginBottom: '8px' }}>
              Cek email kamu!
            </p>
            <p style={{ fontSize: '13px', color: '#8A7060', lineHeight: 1.5 }}>
              Kami kirim link konfirmasi ke <strong>{email}</strong>. Klik link tersebut untuk aktivasi akun.
            </p>
          </div>
        ) : (
          <>
            {/* Google Login */}
            <button
              onClick={handleGoogleLogin}
              disabled={status === 'loading'}
              style={{
                width: '100%', padding: '13px', borderRadius: '12px',
                border: '1px solid #E8D5C4', background: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                fontSize: '14px', fontWeight: 500, color: '#1A0F0A',
                cursor: 'pointer', marginBottom: '16px',
                fontFamily: 'inherit',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Lanjut dengan Google
            </button>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ flex: 1, height: '1px', background: '#E8D5C4' }} />
              <span style={{ fontSize: '12px', color: '#8A7060' }}>atau</span>
              <div style={{ flex: 1, height: '1px', background: '#E8D5C4' }} />
            </div>

            {/* Email Form */}
            <form onSubmit={handleEmailSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {mode === 'register' && (
                <input
                  type="text"
                  placeholder="Nama lengkap"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                  style={inputStyle}
                />
              )}
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                style={inputStyle}
              />
              <input
                type="password"
                placeholder="Password (min. 6 karakter)"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                minLength={6}
                style={inputStyle}
              />

              {errorMsg && (
                <p style={{ fontSize: '12px', color: '#dc2626', margin: 0 }}>{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                style={{
                  width: '100%', padding: '13px',
                  background: '#1A0F0A', color: '#FAF7F2',
                  border: 'none', borderRadius: '12px',
                  fontSize: '14px', fontWeight: 500,
                  cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                  opacity: status === 'loading' ? 0.6 : 1,
                  fontFamily: 'inherit',
                }}
              >
                {status === 'loading' ? 'Memproses...' : mode === 'login' ? 'Masuk' : 'Daftar'}
              </button>
            </form>

            {/* Toggle mode */}
            <p style={{ textAlign: 'center', fontSize: '13px', color: '#8A7060', marginTop: '16px' }}>
              {mode === 'login' ? 'Belum punya akun? ' : 'Sudah punya akun? '}
              <button
                onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setErrorMsg('') }}
                style={{
                  background: 'none', border: 'none', color: '#C9A882',
                  fontWeight: 500, cursor: 'pointer', fontSize: '13px',
                  fontFamily: 'inherit',
                }}
              >
                {mode === 'login' ? 'Daftar' : 'Masuk'}
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: '12px',
  border: '1px solid #E8D5C4',
  fontSize: '14px',
  color: '#1A0F0A',
  background: 'white',
  outline: 'none',
  fontFamily: 'inherit',
  boxSizing: 'border-box',
}
