-- =============================================================================
-- The Third Place — Add Event Gallery Photos Column
-- Run this migration in the Supabase SQL Editor to enable multi-photo event
-- galleries on event detail pages.
-- =============================================================================

alter table public.events
  add column if not exists photos jsonb not null default '[]'::jsonb;
