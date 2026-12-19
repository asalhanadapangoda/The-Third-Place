-- =============================================================================
-- The Third Place — Migration 005: Security Lockdown
-- 1. Restrict audit_logs inserts strictly to admins (or server service_role).
-- 2. Prevent non-admin users from changing their own email column in profiles.
-- 3. Block direct anon inserts to enquiries so all submissions must pass
--    through the rate-limited + honeypot-protected Next.js Server Action
--    (requires SUPABASE_SERVICE_ROLE_KEY to be set in .env.local & Vercel).
-- =============================================================================

-- 1. Tighten audit_logs insert policy (admins only; service_role bypasses RLS)
drop policy if exists "Admins can insert audit logs" on public.audit_logs;
create policy "Admins can insert audit logs" on public.audit_logs
  for insert to authenticated
  with check (public.is_admin());

-- 2. Prevent non-admin users from altering their own email in public.profiles
create or replace function public.guard_profile_email_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.email is distinct from old.email then
    if auth.uid() is not null and not public.is_admin() then
      raise exception 'Forbidden: Users cannot modify their profile email directly.';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_guard_profile_email_change on public.profiles;
create trigger trg_guard_profile_email_change
  before update on public.profiles
  for each row execute function public.guard_profile_email_change();

-- 3. Prevent direct anon spam inserts to public.enquiries
-- IMPORTANT: Make sure SUPABASE_SERVICE_ROLE_KEY is configured in Vercel / .env.local
-- before running these statements!
drop policy if exists "Anon and authenticated can submit enquiries" on public.enquiries;
drop policy if exists "Public can submit enquiries" on public.enquiries;
revoke insert on public.enquiries from anon;
