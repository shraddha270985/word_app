create table if not exists public.users (
  id text primary key,
  name text not null,
  email text unique not null,
  initials text not null,
  color text not null
);

create table if not exists public.documents (
  id text primary key,
  title text not null default 'Untitled document',
  content text not null default '',
  attachments jsonb not null default '[]'::jsonb,
  owner_id text not null references public.users(id),
  updated_at timestamptz not null default now()
);

create table if not exists public.document_shares (
  document_id text not null references public.documents(id) on delete cascade,
  user_id text not null references public.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (document_id, user_id)
);

alter table public.users enable row level security;
alter table public.documents enable row level security;
alter table public.document_shares enable row level security;

create policy "demo users are readable" on public.users for select using (true);
create policy "demo documents are readable" on public.documents for select using (true);
create policy "demo documents can be written" on public.documents for all using (true) with check (true);
create policy "demo shares can be written" on public.document_shares for all using (true) with check (true);

insert into public.users (id, name, email, initials, color) values
  ('maya', 'Maya Chen', 'maya@ajaia.demo', 'MC', '#f07b61'),
  ('noah', 'Noah Williams', 'noah@ajaia.demo', 'NW', '#4f8f8b'),
  ('sofia', 'Sofia Patel', 'sofia@ajaia.demo', 'SP', '#d19a47')
on conflict (id) do nothing;
