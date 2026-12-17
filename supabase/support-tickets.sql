-- Run in the Supabase SQL editor before using /portal/tickets.
create table if not exists public.support_tickets (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  subject text not null check (char_length(subject) between 3 and 160),
  status text not null default 'open' check (status in ('open', 'in_progress', 'resolved')),
  messages jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists support_tickets_user_updated_idx on public.support_tickets (user_id, updated_at desc);
alter table public.support_tickets enable row level security;
-- Browser roles cannot access tickets directly. Server actions use the service role
-- only after verifying the signed-in user and portal role.
create policy "deny direct ticket access" on public.support_tickets for all to anon, authenticated using (false) with check (false);
create or replace function public.touch_support_ticket_updated_at()
returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end; $$;
drop trigger if exists support_tickets_touch_updated_at on public.support_tickets;
create trigger support_tickets_touch_updated_at before update on public.support_tickets for each row execute function public.touch_support_ticket_updated_at();
