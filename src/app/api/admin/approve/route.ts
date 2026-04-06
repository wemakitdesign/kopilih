// src/app/api/admin/approve/route.ts
import { NextResponse } from 'next/server'
import { approveShop } from '@/lib/supabase'

export async function POST(req: Request) {
  const { id } = await req.json()
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

  try {
    await approveShop(id)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}
