// src/app/admin/submissions/page.tsx
import { getPendingShops, getApprovedShops } from '@/lib/supabase'
import { AdminShopCard } from '@/components/ui/AdminShopCard'

export const revalidate = 0

export default async function AdminSubmissionsPage() {
  const [pending, approved] = await Promise.all([
    getPendingShops(),
    getApprovedShops(),
  ])

  return (
    <div className="min-h-screen bg-cream px-4 pb-16">
      {/* Header */}
      <div className="sticky top-0 bg-cream/95 backdrop-blur-sm px-1 pt-4 pb-4 border-b border-espresso-100 mb-4 flex items-center justify-between">
        <h1 className="font-display text-xl text-espresso-800">
          Kopi<span className="text-latte">lih</span>{' '}
          <span className="font-sans font-normal text-base text-espresso-400">Admin</span>
        </h1>
        <a
          href="/api/admin/logout"
          className="text-xs text-espresso-400 border border-espresso-100 px-3 py-1.5 rounded-lg"
        >
          Keluar
        </a>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2.5 mb-6">
        {[
          { label: 'Total Kafe', value: pending.length + approved.length, color: 'text-espresso-800' },
          { label: 'Pending',    value: pending.length,                   color: 'text-amber-700' },
          { label: 'Published',  value: approved.length,                  color: 'text-green-700' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-xl p-3.5 border border-espresso-100">
            <p className={`font-display text-2xl ${stat.color}`}>{stat.value}</p>
            <p className="text-2xs text-espresso-400 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Pending */}
      <p className="text-2xs font-medium text-espresso-400 tracking-widest uppercase mb-3">
        Menunggu Review ({pending.length})
      </p>

      {pending.length === 0 ? (
        <div className="bg-white rounded-xl p-6 text-center border border-espresso-100 mb-6">
          <p className="text-sm text-espresso-400">Tidak ada submisi baru ✓</p>
        </div>
      ) : (
        <div className="mb-8">
          {pending.map(shop => (
            <AdminShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      )}

      {/* Published */}
      <p className="text-2xs font-medium text-espresso-400 tracking-widest uppercase mb-3">
        Published ({approved.length})
      </p>

      {approved.length === 0 ? (
        <div className="bg-white rounded-xl p-6 text-center border border-espresso-100">
          <p className="text-sm text-espresso-400">Belum ada kafe yang dipublish.</p>
        </div>
      ) : (
        <div>
          {approved.map(shop => (
            <AdminShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      )}
    </div>
  )
}