-- =============================================================================
-- The Third Place — Migration 003: Least-Privilege Table Grants for PostgREST
-- Ensures anon & authenticated roles have only the exact SQL privileges needed
-- (Row Level Security in 001 & 002 enforces row-level authorization).
-- =============================================================================

grant usage on schema public to anon, authenticated;

-- Public read-only tables (RLS restricts anon to published/available rows only)
grant select on public.site_settings to anon, authenticated;
grant select on public.pages to anon, authenticated;
grant select on public.menu_categories to anon, authenticated;
grant select on public.menu_items to anon, authenticated;
grant select on public.events to anon, authenticated;
grant select on public.gallery to anon, authenticated;

-- Public enquiry submission (insert-only for anon; RLS restricts reads/updates to admins)
grant insert on public.enquiries to anon, authenticated;

-- Authenticated admin CRUD (enforced by RLS is_admin() policies)
grant insert, update, delete on public.site_settings to authenticated;
grant insert, update, delete on public.pages to authenticated;
grant insert, update, delete on public.menu_categories to authenticated;
grant insert, update, delete on public.menu_items to authenticated;
grant insert, update, delete on public.events to authenticated;
grant insert, update, delete on public.gallery to authenticated;
grant select, update, delete on public.enquiries to authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert on public.audit_logs to authenticated;

-- Explicit defense-in-depth revocations
revoke truncate on all tables in schema public from anon, authenticated;
revoke update, delete on public.audit_logs from anon, authenticated;
