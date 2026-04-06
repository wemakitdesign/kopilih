'use client'
import { useState } from 'react'
import type { CoffeeShop } from '@/types'

export function AdminShopCard({ shop, showDelete = false }: { shop: CoffeeShop; showDelete?: boolean }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done-approve' | 'done-reject' | 'done-delete'>('idle')
  const [confirmDelete, setConfirmDelete] = useState(false)

  async function handleAction(action: 'approve' | 'reject' | 'delete') {
    setStatus('loading')

    const res = await fetch(`/api/admin/${action}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: shop.id }),
    })

    if (res.ok) {
      setStatus(
        action === 'approve' ? 'done-approve' :
        action === 'reject'  ? 'done-reject'  : 'done-delete'
      )
      setTimeout(() => window.location.reload(), 600)
    } else {
      setStatus('idle')
      alert('Gagal. Coba lagi.')
    }
  }

  const isDone = status.startsWith('done')

  return (
    <div style={{
      opacity: isDone ? 0.4 : 1,
      transition: 'opacity 0.3s',
      backgroundColor: 'white',
      borderRadius: '16px',
      padding: '16px',
      border: '0.5px solid #E8D5C4',
      marginBottom: '10px',
    }}>
      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
        <p style={{ fontFamily: 'Georgia, serif', fontSize: '16px', color: '#1A0F0A', margin: 0 }}>
          {shop.name}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0, marginLeft: '8px' }}>
          <span style={{
            fontSize: '10px', fontWeight: 500, padding: '3px 8px',
            borderRadius: '8px',
            background: shop.status === 'approved' ? '#E7F3EE' : '#FEF3E7',
            color: shop.status === 'approved' ? '#2D7A52' : '#A0522D',
          }}>
            {shop.status === 'approved' ? 'Published' : 'Pending'}
          </span>
        </div>
      </div>

      <p style={{ fontSize: '12px', color: '#8A7060', margin: '0 0 8px' }}>
        📍 {shop.address ?? shop.city}
      </p>

      {shop.description && (
        <p style={{ fontSize: '12px', color: '#6B5040', lineHeight: 1.5, margin: '0 0 10px' }}>
          {shop.description}
        </p>
      )}

      {shop.vibe_tags.length > 0 && (
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
          {shop.vibe_tags.map(tag => (
            <span key={tag} style={{
              fontSize: '11px', padding: '3px 10px',
              borderRadius: '10px', background: '#F0EAE0', color: '#6B3F1F',
            }}>{tag}</span>
          ))}
        </div>
      )}

      {/* Actions */}
      {isDone ? (
        <p style={{
          fontSize: '13px', fontWeight: 500, margin: 0,
          color: status === 'done-approve' ? '#2D7A52' : '#A32D2D',
        }}>
          {status === 'done-approve' ? '✓ Dipublish — memuat ulang...' :
           status === 'done-reject'  ? '✕ Ditolak — memuat ulang...' :
                                       '🗑 Dihapus — memuat ulang...'}
        </p>
      ) : confirmDelete ? (
        /* Confirm delete prompt */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <p style={{ fontSize: '12px', color: '#A32D2D', margin: 0, fontWeight: 500 }}>
            Yakin hapus "{shop.name}"? Tindakan ini tidak bisa dibatalkan.
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => handleAction('delete')}
              disabled={status === 'loading'}
              style={{
                flex: 1, padding: '10px', background: '#A32D2D', color: 'white',
                border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: 500,
                cursor: 'pointer', opacity: status === 'loading' ? 0.5 : 1,
              }}
            >
              🗑 Ya, Hapus
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              style={{
                padding: '10px 16px', background: '#F0EAE0', color: '#6B3F1F',
                border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Batal
            </button>
          </div>
        </div>
      ) : shop.status === 'pending' ? (
        /* Pending actions: approve + reject + delete */
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => handleAction('approve')}
            disabled={status === 'loading'}
            style={{
              flex: 1, padding: '10px', background: '#E7F3EE', color: '#2D7A52',
              border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: 500,
              cursor: 'pointer', opacity: status === 'loading' ? 0.5 : 1,
            }}
          >
            ✓ Approve
          </button>
          <button
            onClick={() => handleAction('reject')}
            disabled={status === 'loading'}
            style={{
              padding: '10px 14px', background: '#FCE7E7', color: '#A32D2D',
              border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: 500,
              cursor: 'pointer', opacity: status === 'loading' ? 0.5 : 1,
            }}
          >
            ✕ Tolak
          </button>
          <button
            onClick={() => setConfirmDelete(true)}
            disabled={status === 'loading'}
            style={{
              padding: '10px 14px', background: '#F5F5F5', color: '#888',
              border: 'none', borderRadius: '10px', fontSize: '13px',
              cursor: 'pointer', opacity: status === 'loading' ? 0.5 : 1,
            }}
          >
            🗑
          </button>
        </div>
      ) : (
        /* Published actions: delete only */
        <button
          onClick={() => setConfirmDelete(true)}
          disabled={status === 'loading'}
          style={{
            padding: '8px 16px', background: '#FCE7E7', color: '#A32D2D',
            border: 'none', borderRadius: '10px', fontSize: '12px', fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          🗑 Hapus
        </button>
      )}
    </div>
  )
}