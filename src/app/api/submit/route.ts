// src/app/api/submit/route.ts
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, city, address, description, image_url, instagram_url, vibe_tags } = body

    if (!name || !city) {
      return NextResponse.json({ error: 'Name and city are required' }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('coffee_shops')
      .insert({
        name: name.trim(),
        city,
        address: address?.trim() || null,
        description: description?.trim() || null,
        image_url: image_url?.trim() || null,
        instagram_url: instagram_url?.trim() || null,
        vibe_tags: vibe_tags ?? [],
        status: 'pending',
      })
      .select('id')
      .single()

    if (error) throw error
    return NextResponse.json({ id: data.id }, { status: 201 })
  } catch (err) {
    console.error('Submit error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}