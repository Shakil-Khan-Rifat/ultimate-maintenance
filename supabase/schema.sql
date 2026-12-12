-- Ultimate Maintenance & Cleaning — run this once in Supabase → SQL Editor.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  company text,
  email text not null,
  phone text,
  property_type text,
  size text,
  frequency text,
  timeline text,
  city text,
  message text,
  preferred_contact text,
  score int default 0,
  temperature text default 'warm' check (temperature in ('hot','warm','cold')),
  status text default 'new',
  notes text
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  role text,
  rating int default 5 check (rating between 1 and 5),
  text text not null,
  published boolean default true,
  sample boolean default false
);

create table if not exists public.works (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null,
  category text,
  location text,
  description text,
  image_url text,
  published boolean default true,
  featured boolean default false,
  sample boolean default false
);

alter table public.leads enable row level security;
alter table public.testimonials enable row level security;
alter table public.works enable row level security;

-- Table permissions for the API roles (RLS below decides which rows).
grant usage on schema public to anon, authenticated;
grant insert on public.leads to anon;
grant select on public.testimonials, public.works to anon;
grant all on public.leads, public.testimonials, public.works to authenticated;

-- Visitors may submit the contact form, but never read leads.
drop policy if exists "public can submit leads" on public.leads;
create policy "public can submit leads" on public.leads for insert to anon, authenticated with check (true);
drop policy if exists "admins manage leads" on public.leads;
create policy "admins manage leads" on public.leads for all to authenticated using (true) with check (true);

-- Visitors can read published reviews and work; admins manage everything.
drop policy if exists "public reads published testimonials" on public.testimonials;
create policy "public reads published testimonials" on public.testimonials for select to anon using (published = true);
drop policy if exists "admins manage testimonials" on public.testimonials;
create policy "admins manage testimonials" on public.testimonials for all to authenticated using (true) with check (true);
drop policy if exists "public reads published works" on public.works;
create policy "public reads published works" on public.works for select to anon using (published = true);
drop policy if exists "admins manage works" on public.works;
create policy "admins manage works" on public.works for all to authenticated using (true) with check (true);

-- Public image bucket for "Our Work" photos.
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
drop policy if exists "public reads media" on storage.objects;
create policy "public reads media" on storage.objects for select using (bucket_id = 'media');
drop policy if exists "admins upload media" on storage.objects;
create policy "admins upload media" on storage.objects for insert to authenticated with check (bucket_id = 'media');
drop policy if exists "admins delete media" on storage.objects;
create policy "admins delete media" on storage.objects for delete to authenticated using (bucket_id = 'media');

-- Starter work items using the bundled photos (delete or replace from the admin panel).
-- Starter work items (only if the table is empty). Replace them from the admin panel.
insert into public.works (title, category, location, description, image_url, featured, sample)
select * from (values
 ('Corporate office nightly clean','Office','Boise, ID','Desks, glass, breakrooms and restrooms cleaned and restocked every night.','https://images.unsplash.com/photo-1627905646269-7f034dcc5738?auto=format&fit=crop&w=1600&q=80', true, true),
 ('Floor care & burnishing','Office','Meridian, ID','High-traffic hallway floors scrubbed and burnished to a shine.','https://images.unsplash.com/photo-1718152421680-d1580e843cc9?auto=format&fit=crop&w=1600&q=80', false, true),
 ('Restroom sanitation & restock','Medical','Nampa, ID','Disinfecting high-touch surfaces and restocking supplies.','https://images.unsplash.com/photo-1711361234578-1845b58b20c0?auto=format&fit=crop&w=1600&q=80', false, true)
) as v(title, category, location, description, image_url, featured, sample)
where not exists (select 1 from public.works);
