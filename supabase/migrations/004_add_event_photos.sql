-- =============================================================================
-- The Third Place — Add Event Hero Banner Photos (max 3) & Gallery Photos (max 10)
-- Run this migration in the Supabase SQL Editor.
-- =============================================================================

alter table public.events
  add column if not exists hero_photos jsonb not null default '[]'::jsonb,
  add column if not exists photos jsonb not null default '[]'::jsonb;
