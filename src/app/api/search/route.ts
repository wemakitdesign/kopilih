// src/app/api/search/route.ts
import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q')?.trim()

  if (!q || q.length < 2) {
    return NextResponse.json([])
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const { data, error } = await supabase
    .from('coffee_shops')
    .select('id, name, city, area, image_url, vibe_tags')
    .eq('status', 'approved')
    .or(`name.ilike.%${q}%,city.ilike.%${q}%,area.ilike.%${q}%`)
    .limit(8)

  if (error) return NextResponse.json([])
  return NextResponse.json(data)
}