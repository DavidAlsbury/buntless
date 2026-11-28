-- Buntless Phase 4 Core Schema — Dedicated Isolated Supabase Database
-- Strict ENABLE ROW LEVEL SECURITY + FORCE ROW LEVEL SECURITY on every table.
-- Service-role-only write policies everywhere; safe public read policies ONLY on Bleachers tables.

create extension if not exists pgcrypto;

-- 1. Build Submissions (/submit)
create table if not exists public.buntless_submissions (
  id uuid primary key default gen_random_uuid(),
  queue_id text not null unique,
  project_name text not null,
  builder_name text not null,
  live_url text not null,
  category text not null,
  division text,
  conference text,
  hometown text,
  tagline text,
  funding_status text not null,
  outside_capital_raised text not null default '$0',
  open_to text[] not null default '{}',
  stack_tools text[] not null default '{}',
  team_size integer not null default 1,
  days_to_ship integer not null default 7,
  hours_logged integer not null default 48,
  burn_usd numeric(12, 2) not null default 0,
  seo_score integer,
  geo_score integer,
  estimated_overall integer,
  estimated_farm_tier text,
  created_at timestamptz not null default now()
);

create index if not exists idx_buntless_submissions_created_at
  on public.buntless_submissions (created_at desc);
create index if not exists idx_buntless_submissions_funding_status
  on public.buntless_submissions (funding_status);

-- 2. Bleachers Reactions (/cards/[slug])
create table if not exists public.buntless_bleachers_reactions (
  id uuid primary key default gen_random_uuid(),
  card_slug text not null,
  reaction text not null check (reaction in ('moonshot', 'heat', 'gold_glove', 'error')),
  created_at timestamptz not null default now()
);

create index if not exists idx_buntless_bleachers_reactions_card_slug
  on public.buntless_bleachers_reactions (card_slug, reaction);
create index if not exists idx_buntless_bleachers_reactions_created_at
  on public.buntless_bleachers_reactions (created_at desc);

-- 3. Bleachers Comments (/cards/[slug])
create table if not exists public.buntless_bleachers_comments (
  id uuid primary key default gen_random_uuid(),
  card_slug text not null,
  author text not null,
  handle text not null,
  reaction text not null check (reaction in ('moonshot', 'heat', 'gold_glove', 'error')),
  body text not null,
  is_official_note boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_buntless_bleachers_comments_card_created
  on public.buntless_bleachers_comments (card_slug, created_at desc);

-- 4. Called Your Shot Pick Em Brackets (/derby)
create table if not exists public.buntless_pick_em_brackets (
  id uuid primary key default gen_random_uuid(),
  ticket_id text not null unique,
  predictor_name text not null,
  pick_first text not null,
  pick_second text not null,
  pick_third text not null,
  real_money_wagering boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_buntless_pick_em_brackets_created_at
  on public.buntless_pick_em_brackets (created_at desc);

-- 5. Derby #1 Sprint Waitlist (/derby)
create table if not exists public.buntless_derby_waitlist (
  id uuid primary key default gen_random_uuid(),
  pass_number text not null unique,
  name text not null,
  email text not null,
  role text not null,
  stack text,
  tier text,
  created_at timestamptz not null default now()
);

create index if not exists idx_buntless_derby_waitlist_created_at
  on public.buntless_derby_waitlist (created_at desc);
create index if not exists idx_buntless_derby_waitlist_email
  on public.buntless_derby_waitlist (email);

-- 6. Bird Dog Nominations (/bird-dogs)
create table if not exists public.buntless_bird_dog_nominations (
  id uuid primary key default gen_random_uuid(),
  nomination_id text not null unique,
  bird_dog_handle text not null,
  project_name text not null,
  live_url text not null,
  division text not null,
  why_sleeper text not null,
  status text not null default 'unclaimed_rookie_card_draft_queued',
  created_at timestamptz not null default now()
);

create index if not exists idx_buntless_bird_dog_nominations_created_at
  on public.buntless_bird_dog_nominations (created_at desc);
create index if not exists idx_buntless_bird_dog_nominations_handle
  on public.buntless_bird_dog_nominations (bird_dog_handle);

-- 7. Coaching Staff Applications (/coaches)
create table if not exists public.buntless_coach_applications (
  id uuid primary key default gen_random_uuid(),
  application_id text not null unique,
  name text not null,
  email text not null,
  role text not null,
  proof_url text,
  bio text not null,
  status text not null default 'coaching_staff_review',
  created_at timestamptz not null default now()
);

create index if not exists idx_buntless_coach_applications_created_at
  on public.buntless_coach_applications (created_at desc);

-- 8. Owner's Box Franchise & VIP Skybox Leads (/owners-box)
create table if not exists public.buntless_owners_box_leads (
  id uuid primary key default gen_random_uuid(),
  application_id text not null unique,
  franchise_name text not null,
  principal_name text not null,
  email text not null,
  focus_division text not null,
  grant_tier text not null,
  thesis text not null,
  status text not null default 'owners_box_review',
  created_at timestamptz not null default now()
);

create index if not exists idx_buntless_owners_box_leads_created_at
  on public.buntless_owners_box_leads (created_at desc);

-- ============================================================================
-- STRICT ROW LEVEL SECURITY: ENABLE + FORCE ON EVERY TABLE
-- ============================================================================

alter table public.buntless_submissions enable row level security;
alter table public.buntless_submissions force row level security;

alter table public.buntless_bleachers_reactions enable row level security;
alter table public.buntless_bleachers_reactions force row level security;

alter table public.buntless_bleachers_comments enable row level security;
alter table public.buntless_bleachers_comments force row level security;

alter table public.buntless_pick_em_brackets enable row level security;
alter table public.buntless_pick_em_brackets force row level security;

alter table public.buntless_derby_waitlist enable row level security;
alter table public.buntless_derby_waitlist force row level security;

alter table public.buntless_bird_dog_nominations enable row level security;
alter table public.buntless_bird_dog_nominations force row level security;

alter table public.buntless_coach_applications enable row level security;
alter table public.buntless_coach_applications force row level security;

alter table public.buntless_owners_box_leads enable row level security;
alter table public.buntless_owners_box_leads force row level security;

-- Lock down privileges explicitly: revoke anon/authenticated on private tables,
-- grant read-only SELECT on Bleachers tables, grant full access to service_role.
revoke all on table
  public.buntless_submissions,
  public.buntless_pick_em_brackets,
  public.buntless_derby_waitlist,
  public.buntless_bird_dog_nominations,
  public.buntless_coach_applications,
  public.buntless_owners_box_leads
  from anon, authenticated;

revoke insert, update, delete on table
  public.buntless_bleachers_reactions,
  public.buntless_bleachers_comments
  from anon, authenticated;

grant select on table
  public.buntless_bleachers_reactions,
  public.buntless_bleachers_comments
  to anon, authenticated;

grant all on table
  public.buntless_submissions,
  public.buntless_bleachers_reactions,
  public.buntless_bleachers_comments,
  public.buntless_pick_em_brackets,
  public.buntless_derby_waitlist,
  public.buntless_bird_dog_nominations,
  public.buntless_coach_applications,
  public.buntless_owners_box_leads
  to service_role;

-- Service-role-only full access policies (re-runnable)
drop policy if exists "service_role_all_submissions" on public.buntless_submissions;
create policy "service_role_all_submissions"
  on public.buntless_submissions for all to service_role
  using (true) with check (true);

drop policy if exists "service_role_all_bleachers_reactions" on public.buntless_bleachers_reactions;
create policy "service_role_all_bleachers_reactions"
  on public.buntless_bleachers_reactions for all to service_role
  using (true) with check (true);

drop policy if exists "public_read_bleachers_reactions" on public.buntless_bleachers_reactions;
create policy "public_read_bleachers_reactions"
  on public.buntless_bleachers_reactions for select to anon, authenticated
  using (true);

drop policy if exists "service_role_all_bleachers_comments" on public.buntless_bleachers_comments;
create policy "service_role_all_bleachers_comments"
  on public.buntless_bleachers_comments for all to service_role
  using (true) with check (true);

drop policy if exists "public_read_bleachers_comments" on public.buntless_bleachers_comments;
create policy "public_read_bleachers_comments"
  on public.buntless_bleachers_comments for select to anon, authenticated
  using (true);

drop policy if exists "service_role_all_pick_em" on public.buntless_pick_em_brackets;
create policy "service_role_all_pick_em"
  on public.buntless_pick_em_brackets for all to service_role
  using (true) with check (true);

drop policy if exists "service_role_all_derby_waitlist" on public.buntless_derby_waitlist;
create policy "service_role_all_derby_waitlist"
  on public.buntless_derby_waitlist for all to service_role
  using (true) with check (true);

drop policy if exists "service_role_all_bird_dogs" on public.buntless_bird_dog_nominations;
create policy "service_role_all_bird_dogs"
  on public.buntless_bird_dog_nominations for all to service_role
  using (true) with check (true);

drop policy if exists "service_role_all_coaches" on public.buntless_coach_applications;
create policy "service_role_all_coaches"
  on public.buntless_coach_applications for all to service_role
  using (true) with check (true);

drop policy if exists "service_role_all_owners_box" on public.buntless_owners_box_leads;
create policy "service_role_all_owners_box"
  on public.buntless_owners_box_leads for all to service_role
  using (true) with check (true);
