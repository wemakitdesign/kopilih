// src/app/api/admin/login/route.ts
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { password } = await req.json()
  const validPassword = process.env.ADMIN_PASSWORD

  if (!validPassword || password !== validPassword) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const response = NextResponse.json({ ok: true })
  response.cookies.set('kopilih_admin', process.env.ADMIN_SECRET_TOKEN!, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  })

  return response
}
