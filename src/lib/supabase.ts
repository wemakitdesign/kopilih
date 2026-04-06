// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js'
import type { CoffeeShop, ShopSubmission, ShopFilters } from '@/types'

// ─── Client (public, browser-safe) ──────────────────────────────────────────
// Uses anon key — RLS policies apply (only reads approved shops)
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// ─── Admin client (server-side only) ────────────────────────────────────────
// Uses service_role key — bypasses RLS. NEVER expose to the browser.
export const supabaseAdmin = () =>
  createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

// ─── Queries ─────────────────────────────────────────────────────────────────

/** Fetch all approved shops, optionally filtered by city and/or vibe */
export async function getApprovedShops(filters?: ShopFilters): Promise<CoffeeShop[]> {
  let query = supabase
    .from('coffee_shops')
    .select('*')
    .eq('status', 'approved')
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })

  if (filters?.city) {
    query = query.eq('city', filters.city)
  }
  if (filters?.vibe) {
    query = query.contains('vibe_tags', [filters.vibe])
  }

  const { data, error } = await query
  if (error) throw error
  return data as CoffeeShop[]
}

/** Fetch a single approved shop by ID */
export async function getShopById(id: string): Promise<CoffeeShop | null> {
  const { data, error } = await supabase
    .from('coffee_shops')
    .select('*')
    .eq('id', id)
    .eq('status', 'approved')
    .single()

  if (error) return null
  return data as CoffeeShop
}

/** Submit a new coffee shop (public — status defaults to 'pending' via DB) */
export async function submitShop(submission: ShopSubmission): Promise<{ id: string }> {
  const { data, error } = await supabase
    .from('coffee_shops')
    .insert({ ...submission, status: 'pending' })
    .select('id')
    .single()

  if (error) throw error
  return data
}

// ─── Admin queries (used in API routes with service_role) ────────────────────

/** Fetch all pending submissions — admin only */
export async function getPendingShops(): Promise<CoffeeShop[]> {
  const { data, error } = await supabaseAdmin()
    .from('coffee_shops')
    .select('*')
    .eq('status', 'pending')
    .order('created_at', { ascending: true })

  if (error) throw error
  return data as CoffeeShop[]
}

/** Approve a shop — admin only */
export async function approveShop(id: string): Promise<void> {
  const { error } = await supabaseAdmin()
    .from('coffee_shops')
    .update({ status: 'approved' })
    .eq('id', id)

  if (error) throw error
}

/** Reject a shop — admin only */
export async function rejectShop(id: string): Promise<void> {
  const { error } = await supabaseAdmin()
    .from('coffee_shops')
    .update({ status: 'rejected' })
    .eq('id', id)

  if (error) throw error
}
