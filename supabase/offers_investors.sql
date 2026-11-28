-- PharmaHUB: Offers + Investors
-- Run once in Supabase → SQL Editor.

-- 1) Investors (admin only)
create table if not exists public.investors (
  id          bigint generated always as identity primary key,
  name        text not null,          -- investor name
  company     text,                   -- investor company
  phone       text,
  created_at  timestamptz not null default now()
);

alter table public.investors enable row level security;

drop policy if exists "investors admin all" on public.investors;
create policy "investors admin all" on public.investors
  for all to authenticated
  using (exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role = 'admin'))
  with check (exists (select 1 from public.user_roles r where r.user_id = auth.uid() and r.role = 'admin'));

-- 2) Extra columns on medicines
alter table public.medicines
  add column if not exists investor_id     bigint references public.investors(id) on delete set null,
  add column if not exists brand           text,            -- startup brand name shown to customers
  add column if not exists original_price  numeric(10,2),   -- price before discount (shown struck-through)
  add column if not exists usage_info      text,            -- how to use / usage details
  add column if not exists is_featured     boolean not null default false;  -- show in "Top Offers"

create index if not exists medicines_investor_idx on public.medicines(investor_id);
create index if not exists medicines_featured_idx on public.medicines(is_featured) where is_featured;

-- NOTE: medicines.price stays the REAL selling price (what place_order charges).
-- original_price is display only. Discount % = round((1 - price/original_price) * 100).
