// src/app/api/admin/reject/route.ts
import { NextResponse } from 'next/server'
import { rejectShop } from '@/lib/supabase'

export async function POST(req: Request) {
  const { id } = await req.json()
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

  try {
    await rejectShop(id)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}
