'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLogin() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(false)

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      if (res.ok) {
        router.push('/admin/submissions')
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px',
      backgroundColor: '#FAF7F2',
    }}>
      {/* Logo */}
      <img
        src="/kopilih-logo.svg"
        alt="Kopilih"
        style={{ width: '150px', marginBottom: '8px' }}
      />
      <p style={{ fontSize: '13px', color: '#8A7060', marginBottom: '40px' }}>
        Admin Panel
      </p>

      <form onSubmit={handleLogin} style={{ width: '100%', maxWidth: '320px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 16px',
            borderRadius: '12px',
            border: '1px solid #E8D5C4',
            fontSize: '14px',
            outline: 'none',
            backgroundColor: 'white',
            boxSizing: 'border-box',
            fontFamily: 'inherit',
          }}
        />

        {error && (
          <p style={{ fontSize: '13px', color: '#dc2626', margin: 0 }}>
            Password salah. Coba lagi.
          </p>
        )}

        <button
          type="submit"
          disabled={loading || !password}
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: '#1A0F0A',
            color: '#FAF7F2',
            border: 'none',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: 500,
            cursor: loading || !password ? 'not-allowed' : 'pointer',
            opacity: loading || !password ? 0.5 : 1,
            fontFamily: 'inherit',
          }}
        >
          {loading ? 'Masuk...' : 'Masuk'}
        </button>
      </form>
    </div>
  )
}