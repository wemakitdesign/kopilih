-- ============================================
-- KOPILIH — Supabase Schema
-- Run this in your Supabase SQL Editor
-- ============================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================
-- TABLE: coffee_shops
-- ============================================
create table public.coffee_shops (
  id            uuid primary key default uuid_generate_v4(),
  name          text not null,
  city          text not null,
  address       text,
  description   text,
  image_url     text,
  instagram_url text,
  maps_url      text,
  vibe_tags     text[] default '{}',
  price_range   text check (price_range in ('budget', 'mid', 'premium')),
  status        text not null default 'pending'
                  check (status in ('pending', 'approved', 'rejected')),
  featured      boolean not null default false,
  wifi          boolean default null,
  power_outlets boolean default null,
  pet_friendly  boolean default null,
  submitted_by  text,        -- optional: submitter email or name
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- Auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger on_coffee_shop_updated
  before update on public.coffee_shops
  for each row execute procedure public.handle_updated_at();

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
alter table public.coffee_shops enable row level security;

-- Public: read approved shops only
create policy "Public can read approved shops"
  on public.coffee_shops for select
  using (status = 'approved');

-- Public: submit new shops (insert only, pending status enforced)
create policy "Public can submit shops"
  on public.coffee_shops for insert
  with check (status = 'pending');

-- Admin: full access via service role key (used in /admin API routes)
-- No additional policy needed — service_role bypasses RLS

-- ============================================
-- INDEXES
-- ============================================
create index idx_coffee_shops_status   on public.coffee_shops (status);
create index idx_coffee_shops_city     on public.coffee_shops (city);
create index idx_coffee_shops_featured on public.coffee_shops (featured) where featured = true;
create index idx_coffee_shops_vibe     on public.coffee_shops using gin (vibe_tags);

-- ============================================
-- SEED DATA (sample approved shops)
-- ============================================
insert into public.coffee_shops
  (name, city, address, description, image_url, instagram_url, vibe_tags, price_range, status, featured, wifi, power_outlets, pet_friendly)
values
  (
    'Arkana Coffee',
    'Jakarta',
    'Jl. Cikini Raya No. 10, Menteng',
    'Pengalaman ngopi yang tenang di tengah kota — interior hangat dengan pencahayaan amber, musik jazz lembut, dan espresso yang serius.',
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800',
    'https://instagram.com/arkanacoffee',
    array['aesthetic', 'cozy', 'work-friendly'],
    'mid',
    'approved',
    true,
    true, true, true
  ),
  (
    'Meraki Brew Co.',
    'Bandung',
    'Jl. Ir. H. Juanda No. 45, Dago',
    'Roastery industrial dengan koleksi single origin dari seluruh Nusantara. Suasana tenang, cocok untuk kerja atau diskusi panjang.',
    'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800',
    'https://instagram.com/merakibrew',
    array['work-friendly', 'aesthetic'],
    'mid',
    'approved',
    false,
    true, true, false
  ),
  (
    'Daun Kopi',
    'Bali',
    'Jl. Batu Bolong No. 8, Canggu',
    'Kafe outdoor dengan pemandangan sawah yang lush. Menu andalannya: cold brew dan smoothie tropis yang segar.',
    'https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=800',
    'https://instagram.com/daunkopi',
    array['aesthetic', 'outdoor', 'social'],
    'mid',
    'approved',
    true,
    true, false, true
  ),
  (
    'Filosopi Ngopi',
    'Yogyakarta',
    'Jl. Prawirotaman No. 3, Kotagede',
    'Kafe bergaya Jawa klasik dengan sentuhan modern. Kopi tubruk dan wedang jahe menjadi andalan di sini.',
    'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800',
    'https://instagram.com/filosofingopi',
    array['cozy', 'aesthetic'],
    'budget',
    'approved',
    false,
    false, false, false
  );
