# Kopilih ☕

> Discover the best coffee shops in Indonesia, curated by vibe.

Mobile-first coffee shop discovery platform built with **Next.js 14**, **Supabase**, and **Tailwind CSS**.

---

## Project Structure

```
kopilih/
├── src/
│   ├── app/
│   │   ├── page.tsx                  ← Home feed (/)
│   │   ├── layout.tsx                ← Root layout
│   │   ├── globals.css
│   │   ├── kafe/[id]/page.tsx        ← Detail page (/kafe/:id)
│   │   ├── submit/page.tsx           ← Submit form (/submit)
│   │   ├── admin/
│   │   │   ├── login/page.tsx        ← Admin login (/admin/login)
│   │   │   └── submissions/page.tsx  ← Admin dashboard (/admin/submissions)
│   │   └── api/
│   │       ├── submit/route.ts       ← POST /api/submit
│   │       └── admin/
│   │           ├── login/route.ts    ← POST /api/admin/login
│   │           ├── logout/route.ts   ← GET  /api/admin/logout
│   │           ├── approve/route.ts  ← POST /api/admin/approve
│   │           └── reject/route.ts   ← POST /api/admin/reject
│   ├── components/
│   │   ├── ui/
│   │   │   ├── ShopCard.tsx          ← Feed card (full + small variant)
│   │   │   ├── FilterBar.tsx         ← City + vibe filter chips
│   │   │   └── AdminShopCard.tsx     ← Admin approve/reject card
│   │   └── layout/
│   │       └── BottomNav.tsx         ← 2-tab bottom navigation
│   ├── lib/
│   │   └── supabase.ts               ← All DB queries
│   └── types/
│       └── index.ts                  ← Shared TypeScript types
├── supabase/
│   └── schema.sql                    ← Run this in Supabase SQL Editor
├── middleware.ts                     ← Protects /admin routes
├── tailwind.config.ts
├── next.config.ts
└── .env.example                      ← Copy → .env.local and fill in
```

---

## Quick Start

### 1. Clone and install

```bash
git clone https://github.com/yourname/kopilih.git
cd kopilih
npm install
```

### 2. Set up Supabase

1. Go to [supabase.com](https://supabase.com) → New Project
2. Open the **SQL Editor**
3. Paste and run the contents of `supabase/schema.sql`
4. Go to **Project Settings → API** and copy your keys

### 3. Configure environment

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

ADMIN_PASSWORD=your-strong-password
ADMIN_SECRET_TOKEN=$(openssl rand -hex 32)

NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Pages

| Route | Access | Description |
|---|---|---|
| `/` | Public | Home feed — approved coffee shops |
| `/kafe/[id]` | Public | Coffee shop detail page |
| `/submit` | Public | Submit a new coffee shop |
| `/admin/login` | Public | Admin login page |
| `/admin/submissions` | Admin only | Review pending submissions |

---

## Admin Access

Navigate to `/admin/login` and enter the password set in `ADMIN_PASSWORD`.

The admin panel is **not linked anywhere in the public UI** — share the URL only with your team.

---

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

In the Vercel dashboard, add all your `.env.local` variables under **Settings → Environment Variables**.

Set `NEXT_PUBLIC_SITE_URL` to your production URL (e.g. `https://kopilih.vercel.app`).

---

## Design System

| Token | Value |
|---|---|
| Display font | Playfair Display |
| Body font | DM Sans |
| Primary color | Espresso `#1A0F0A` |
| Accent | Latte `#C9A882` |
| Background | Cream `#FAF7F2` |
| Card radius | `rounded-xl` (18px) |

---

## Roadmap (Post-MVP)

- [ ] Supabase Storage for image uploads (replace URL input)
- [ ] Supabase Auth for user accounts + saved shops
- [ ] City-based landing pages for SEO
- [ ] Featured / sponsored listings
- [ ] Rating and review system
- [ ] PWA support (installable on home screen)
