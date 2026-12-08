-- PharmaHUB: remove the Investors / Top Offers feature from the database.
-- Take a backup first (Supabase -> Database -> Backups), then run in SQL Editor.
-- If a statement fails because something depends on a column, send the error message.

-- 1) Investors / Top Offers
drop index if exists public.medicines_investor_idx;
drop index if exists public.medicines_featured_idx;
alter table public.medicines
  drop column if exists investor_id,
  drop column if exists brand,
  drop column if exists original_price,
  drop column if exists usage_info,
  drop column if exists is_featured;
drop table if exists public.investors;

-- 2) OPTIONAL: tables of a WhatsApp bot that does not exist (not used anywhere in the code)
-- drop table if exists public.wa_processed_messages;
-- drop table if exists public.assistance_requests;
