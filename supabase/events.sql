-- Free event listings for teamracing.uk/events. Run once on a new Supabase project.
-- Rules: anyone can read approved listings; a signed-in person manages only their own;
-- only an admin (app_metadata.role = 'admin') can approve or reject.
create table public.event_listings (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 3 and 90),
  type text not null check (type in ('Car meet','Coffee and cars','Modified and JDM','Classic','Supercar','Club meet','Track and drift','Show or festival','Autojumble')),
  starts date not null,
  ends date,
  region text not null check (region in ('London','South East','East of England','South West','East Midlands','West Midlands','North West','Yorkshire','North East','Scotland','Wales','Northern Ireland')),
  place text not null check (char_length(place) between 2 and 60),
  venue text not null check (char_length(venue) between 2 and 120),
  host text check (char_length(host) <= 80),
  free_entry boolean not null default true,
  link text check (link ~ '^https?://' and char_length(link) <= 300),
  summary text not null check (char_length(summary) between 10 and 400),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  constraint ends_after_start check (ends is null or (ends >= starts and ends <= starts + 31))
);
create index event_listings_status_starts on public.event_listings (status, starts);
create index event_listings_owner on public.event_listings (owner);

alter table public.event_listings enable row level security;
revoke all on public.event_listings from anon, authenticated;
-- Visitors never see who owns a listing.
grant select (id, title, type, starts, ends, region, place, venue, host, free_entry, link, summary, status) on public.event_listings to anon;
grant select, delete on public.event_listings to authenticated;
grant insert (title, type, starts, ends, region, place, venue, host, free_entry, link, summary) on public.event_listings to authenticated;
grant update (title, type, starts, ends, region, place, venue, host, free_entry, link, summary, status) on public.event_listings to authenticated;

create policy "visitors read approved" on public.event_listings for select to anon using (status = 'approved');
create policy "owners and admin read" on public.event_listings for select to authenticated
  using (status = 'approved' or owner = (select auth.uid()) or (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
create policy "owners add" on public.event_listings for insert to authenticated with check (owner = (select auth.uid()));
create policy "owners and admin change" on public.event_listings for update to authenticated
  using (owner = (select auth.uid()) or (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check (owner = (select auth.uid()) or (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
create policy "owners and admin delete" on public.event_listings for delete to authenticated
  using (owner = (select auth.uid()) or (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Anything a non-admin adds or edits goes back to "pending", with a cap to stop flooding.
create function public.event_listings_guard() returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  if auth.uid() is not null and coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') <> 'admin' then
    new.status := 'pending';
    if tg_op = 'INSERT' and (select count(*) from public.event_listings e where e.owner = auth.uid() and e.status = 'pending') >= 10 then
      raise exception 'You already have 10 events waiting to be checked.';
    end if;
  end if;
  return new;
end $$;
revoke execute on function public.event_listings_guard() from public, anon, authenticated;
create trigger event_listings_guard before insert or update on public.event_listings for each row execute function public.event_listings_guard();
