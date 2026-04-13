'use client'
// src/app/submit/page.tsx
import { useState, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@supabase/supabase-js'
import { BottomNav } from '@/components/layout/BottomNav'
import { AuthModal } from '@/components/ui/AuthModal'
import { useAuth } from '@/context/AuthContext'
import { CITIES, VIBE_OPTIONS, type VibeTag } from '@/types'

type Status = 'idle' | 'loading' | 'success' | 'error'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function SubmitPage() {
  const { user } = useAuth()
  const [showAuth, setShowAuth] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [selectedVibes, setSelectedVibes] = useState<VibeTag[]>([])
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [uploadProgress, setUploadProgress] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [form, setForm] = useState({
    name: '', city: '', address: '',
    instagram_url: '', description: '',
  })

  function toggleVibe(vibe: VibeTag) {
    setSelectedVibes(prev =>
      prev.includes(vibe) ? prev.filter(v => v !== vibe) : [...prev, vibe]
    )
  }

  function update(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      alert('Hanya file JPG, PNG, atau WEBP yang diizinkan.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      alert('Ukuran file maksimal 5MB.')
      return
    }
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  async function uploadImage(file: File): Promise<string> {
    const ext = file.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
    setUploadProgress('Mengupload foto...')
    const { error } = await supabase.storage
      .from('coffee-images')
      .upload(fileName, file, { cacheControl: '3600', upsert: false })
    if (error) throw error
    const { data } = supabase.storage.from('coffee-images').getPublicUrl(fileName)
    return data.publicUrl
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    // Check auth before submit
    if (!user) {
      setShowAuth(true)
      return
    }

    if (!form.name || !form.city) return
    setStatus('loading')

    try {
      let image_url: string | null = null
      if (imageFile) image_url = await uploadImage(imageFile)
      setUploadProgress('Menyimpan data...')

      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          image_url,
          vibe_tags: selectedVibes,
          submitted_by: user.email,
        }),
      })

      if (!res.ok) throw new Error()
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      setUploadProgress('')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-8 text-center gap-4">
        <span className="text-6xl mb-2">☕</span>
        <h2 className="font-display text-2xl text-espresso-800">Terima kasih!</h2>
        <p className="text-sm text-espresso-400 leading-relaxed">
          Kafe kamu sudah kami terima dan sedang menunggu review dari tim Kopilih.
          Kami akan mempublikasikannya dalam 1–2 hari kerja.
        </p>
        <Link href="/" className="mt-4 px-6 py-3 bg-cream-dark text-espresso-700 text-sm font-medium rounded-xl border border-espresso-100">
          Kembali ke Beranda
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm px-5 pt-4 pb-4 border-b border-espresso-100 flex items-center gap-3">
        <Link href="/" className="w-9 h-9 rounded-full bg-cream-dark flex items-center justify-center border border-espresso-100 flex-shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A0F0A" strokeWidth="1.5" strokeLinecap="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </Link>
        <Image src="/kopilih-logo.svg" alt="Kopilih" width={90} height={33} />
      </header>

      {/* Auth prompt banner — show if not logged in */}
      {!user && (
        <div style={{
          background: '#FEF3E7', padding: '12px 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <p style={{ fontSize: '13px', color: '#A0522D' }}>
            Masuk untuk submit kafe
          </p>
          <button
            onClick={() => setShowAuth(true)}
            style={{
              padding: '6px 14px', background: '#1A0F0A', color: 'white',
              border: 'none', borderRadius: '8px', fontSize: '12px',
              fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
            }}
          >
            Masuk
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 pt-5 pb-32 space-y-4">
        <p className="text-sm text-espresso-400 leading-relaxed">
          Punya tempat ngopi favorit? Bagikan ke komunitas Kopilih.
        </p>

        {/* Image Upload */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-espresso-400 tracking-wide uppercase">Foto Kafe</label>
          {imagePreview ? (
            <div className="relative w-full h-48 rounded-xl overflow-hidden bg-cream-dark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
              <button type="button" onClick={() => { setImageFile(null); setImagePreview(null) }}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-espresso-800/75 text-white flex items-center justify-center text-sm">
                ✕
              </button>
            </div>
          ) : (
            <button type="button" onClick={() => fileInputRef.current?.click()}
              className="w-full h-40 rounded-xl border-2 border-dashed border-espresso-200 bg-cream-dark flex flex-col items-center justify-center gap-2 text-espresso-400">
              <span className="text-3xl">📷</span>
              <span className="text-sm font-medium">Pilih foto</span>
              <span className="text-xs">JPG, PNG, WEBP · Maks 5MB</span>
            </button>
          )}
          <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFileChange} className="hidden" />
        </div>

        {/* Name */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-espresso-400 tracking-wide uppercase">Nama Kafe *</label>
          <input required type="text" placeholder="mis. Arkana Coffee" value={form.name} onChange={e => update('name', e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-espresso-100 bg-white text-sm text-espresso-800 placeholder:text-espresso-200 focus:outline-none focus:border-latte focus:ring-2 focus:ring-latte/20" />
        </div>

        {/* City */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-espresso-400 tracking-wide uppercase">Kota *</label>
          <select required value={form.city} onChange={e => update('city', e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-espresso-100 bg-white text-sm text-espresso-800 focus:outline-none focus:border-latte focus:ring-2 focus:ring-latte/20">
            <option value="">Pilih kota...</option>
            {CITIES.map(city => <option key={city} value={city}>{city}</option>)}
          </select>
        </div>

        {/* Address */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-espresso-400 tracking-wide uppercase">Alamat</label>
          <input type="text" placeholder="mis. Jl. Cikini Raya No. 10" value={form.address} onChange={e => update('address', e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-espresso-100 bg-white text-sm text-espresso-800 placeholder:text-espresso-200 focus:outline-none focus:border-latte focus:ring-2 focus:ring-latte/20" />
        </div>

        {/* Instagram */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-espresso-400 tracking-wide uppercase">Link Instagram</label>
          <input type="url" placeholder="https://instagram.com/namakafe" value={form.instagram_url} onChange={e => update('instagram_url', e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-espresso-100 bg-white text-sm text-espresso-800 placeholder:text-espresso-200 focus:outline-none focus:border-latte focus:ring-2 focus:ring-latte/20" />
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-espresso-400 tracking-wide uppercase">Deskripsi Singkat</label>
          <textarea rows={3} placeholder="Ceritakan vibe-nya dalam 2–3 kalimat..." value={form.description} onChange={e => update('description', e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-espresso-100 bg-white text-sm text-espresso-800 placeholder:text-espresso-200 focus:outline-none focus:border-latte focus:ring-2 focus:ring-latte/20 resize-none" />
        </div>

        {/* Vibe tags */}
        <div className="space-y-2">
          <label className="block text-xs font-medium text-espresso-400 tracking-wide uppercase">Vibe — pilih semua yang sesuai</label>
          <div className="flex flex-wrap gap-2">
            {VIBE_OPTIONS.map(({ value, label, emoji }) => (
              <button key={value} type="button" onClick={() => toggleVibe(value)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors ${
                  selectedVibes.includes(value) ? 'bg-espresso-800 text-cream border-espresso-800' : 'bg-white text-espresso-400 border-espresso-100'
                }`}>
                {emoji} {label}
              </button>
            ))}
          </div>
        </div>

        {status === 'error' && (
          <p className="text-xs text-red-600 bg-red-50 px-4 py-3 rounded-xl">
            Terjadi kesalahan. Pastikan ukuran foto tidak lebih dari 5MB dan coba lagi.
          </p>
        )}

        <button type="submit" disabled={status === 'loading' || !form.name || !form.city}
          className="w-full py-4 bg-espresso-800 text-cream text-sm font-medium rounded-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
          {status === 'loading' ? (
            <><span className="w-4 h-4 border-2 border-cream/40 border-t-cream rounded-full animate-spin" />{uploadProgress || 'Memproses...'}</>
          ) : (
            user ? 'Kirim untuk Review →' : 'Masuk untuk Submit →'
          )}
        </button>

        <div style={{ height: '16px' }} />
      </form>

      <BottomNav />

      <AuthModal
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
        redirectMessage="Masuk dulu untuk submit kafe ke Kopilih."
      />
    </div>
  )
}