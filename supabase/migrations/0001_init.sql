-- The NICE Guides - initial schema
-- Content tables (games/guides) mirror the bilingual structure used by
-- src/data/*.ts. The app currently reads that static data at build time;
-- these tables are prepared for a later move to Supabase-backed content
-- without requiring a schema change. Local guide progress is deliberately
-- NOT modelled here - it lives only in the visitor's browser.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Admin profiles: any row here marks the corresponding auth.users id as an
-- administrator. There is no public sign-up path - see README for how to
-- create the first admin account.
-- ---------------------------------------------------------------------------
create table if not exists admin_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table admin_profiles enable row level security;

create policy "Admins can read their own profile"
  on admin_profiles for select
  using (id = auth.uid());

-- ---------------------------------------------------------------------------
-- Games
-- ---------------------------------------------------------------------------
create table if not exists games (
  slug text primary key,
  title text not null,
  franchise text not null check (franchise in ('dark-pictures', 'standalone')),
  theme text not null,
  tagline_de text not null,
  tagline_en text not null,
  synopsis_de text not null,
  synopsis_en text not null,
  release_date date,
  platforms text[],
  developer text,
  publisher text,
  playtime_min_hours int,
  playtime_max_hours int,
  suggested_difficulty text check (suggested_difficulty in ('casual', 'standard', 'challenging')),
  age_rating_system text,
  age_rating_value text,
  trailer_id text,
  achievements_platform_label text,
  achievements_total_count int,
  achievements_has_platinum boolean,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table games enable row level security;

create policy "Games are publicly readable"
  on games for select
  using (true);

create policy "Only admins can modify games"
  on games for all
  using (exists (select 1 from admin_profiles where id = auth.uid()))
  with check (exists (select 1 from admin_profiles where id = auth.uid()));

create table if not exists game_characters (
  id uuid primary key default gen_random_uuid(),
  game_slug text not null references games (slug) on delete cascade,
  character_key text not null,
  name text not null,
  role_de text not null,
  role_en text not null,
  summary_de text not null,
  summary_en text not null,
  fate_is_spoiler boolean not null default false,
  sort_order int not null default 0,
  unique (game_slug, character_key)
);

create index if not exists game_characters_game_slug_idx on game_characters (game_slug, sort_order);

alter table game_characters enable row level security;

create policy "Game characters are publicly readable"
  on game_characters for select
  using (true);

create policy "Only admins can modify game characters"
  on game_characters for all
  using (exists (select 1 from admin_profiles where id = auth.uid()))
  with check (exists (select 1 from admin_profiles where id = auth.uid()));

create table if not exists game_relationships (
  id uuid primary key default gen_random_uuid(),
  game_slug text not null references games (slug) on delete cascade,
  character_a text not null,
  character_b text not null,
  summary_de text not null,
  summary_en text not null
);

create index if not exists game_relationships_game_slug_idx on game_relationships (game_slug);

alter table game_relationships enable row level security;

create policy "Game relationships are publicly readable"
  on game_relationships for select
  using (true);

create policy "Only admins can modify game relationships"
  on game_relationships for all
  using (exists (select 1 from admin_profiles where id = auth.uid()))
  with check (exists (select 1 from admin_profiles where id = auth.uid()));

create table if not exists content_warnings (
  id uuid primary key default gen_random_uuid(),
  game_slug text not null references games (slug) on delete cascade,
  warning_key text not null,
  label_de text not null,
  label_en text not null,
  unique (game_slug, warning_key)
);

create index if not exists content_warnings_game_slug_idx on content_warnings (game_slug);

alter table content_warnings enable row level security;

create policy "Content warnings are publicly readable"
  on content_warnings for select
  using (true);

create policy "Only admins can modify content warnings"
  on content_warnings for all
  using (exists (select 1 from admin_profiles where id = auth.uid()))
  with check (exists (select 1 from admin_profiles where id = auth.uid()));

-- ---------------------------------------------------------------------------
-- Guides
-- ---------------------------------------------------------------------------
create table if not exists guides (
  slug text primary key,
  game_slug text not null references games (slug) on delete cascade,
  category text not null check (category in ('walkthrough', 'trophy-guide', 'collectibles', 'choices', 'characters', 'other')),
  platforms text[],
  difficulty text check (difficulty in ('casual', 'standard', 'challenging')),
  estimated_duration_minutes int,
  title_de text not null,
  title_en text not null,
  short_description_de text not null,
  short_description_en text not null,
  tags text[] not null default '{}',
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists guides_game_slug_idx on guides (game_slug);

alter table guides enable row level security;

create policy "Guides are publicly readable"
  on guides for select
  using (true);

create policy "Only admins can modify guides"
  on guides for all
  using (exists (select 1 from admin_profiles where id = auth.uid()))
  with check (exists (select 1 from admin_profiles where id = auth.uid()));

create table if not exists guide_chapters (
  id uuid primary key default gen_random_uuid(),
  guide_slug text not null references guides (slug) on delete cascade,
  chapter_key text not null,
  title_de text not null,
  title_en text not null,
  sort_order int not null default 0,
  unique (guide_slug, chapter_key)
);

create index if not exists guide_chapters_guide_slug_idx on guide_chapters (guide_slug, sort_order);

alter table guide_chapters enable row level security;

create policy "Guide chapters are publicly readable"
  on guide_chapters for select
  using (true);

create policy "Only admins can modify guide chapters"
  on guide_chapters for all
  using (exists (select 1 from admin_profiles where id = auth.uid()))
  with check (exists (select 1 from admin_profiles where id = auth.uid()));

create table if not exists guide_steps (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid not null references guide_chapters (id) on delete cascade,
  step_key text not null,
  title_de text not null,
  title_en text not null,
  body_de text not null,
  body_en text not null,
  optional boolean not null default false,
  is_spoiler boolean not null default false,
  warning_de text,
  warning_en text,
  sort_order int not null default 0,
  unique (chapter_id, step_key)
);

create index if not exists guide_steps_chapter_id_idx on guide_steps (chapter_id, sort_order);

alter table guide_steps enable row level security;

create policy "Guide steps are publicly readable"
  on guide_steps for select
  using (true);

create policy "Only admins can modify guide steps"
  on guide_steps for all
  using (exists (select 1 from admin_profiles where id = auth.uid()))
  with check (exists (select 1 from admin_profiles where id = auth.uid()));

-- Files attached to a guide (e.g. savegames). Not wired up to the app's
-- upload UI yet - the Guide type already has a `downloads` field and the
-- guide detail page renders a "Downloads" section whenever it isn't empty.
-- To actually let the admin upload files, create a matching Storage bucket
-- (e.g. "guide-downloads") with public read access and admin-only write,
-- and populate this table (or the static guide data) with its file URLs.
create table if not exists guide_downloads (
  id uuid primary key default gen_random_uuid(),
  guide_slug text not null references guides (slug) on delete cascade,
  label text not null,
  description_de text,
  description_en text,
  storage_path text not null,
  size_label text,
  created_at timestamptz not null default now()
);

create index if not exists guide_downloads_guide_slug_idx on guide_downloads (guide_slug);

alter table guide_downloads enable row level security;

create policy "Guide downloads are publicly readable"
  on guide_downloads for select
  using (true);

create policy "Only admins can modify guide downloads"
  on guide_downloads for all
  using (exists (select 1 from admin_profiles where id = auth.uid()))
  with check (exists (select 1 from admin_profiles where id = auth.uid()));

-- ---------------------------------------------------------------------------
-- Guestbook
-- ---------------------------------------------------------------------------
create table if not exists guestbook_entries (
  id uuid primary key default gen_random_uuid(),
  display_name text not null check (char_length(display_name) between 1 and 60),
  subject text check (subject is null or char_length(subject) <= 120),
  content_html text not null check (char_length(content_html) <= 5000),
  content_json jsonb not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  consent_name_public boolean not null default true,
  created_at timestamptz not null default now(),
  moderated_at timestamptz
);

create index if not exists guestbook_entries_status_created_idx
  on guestbook_entries (status, created_at desc);

alter table guestbook_entries enable row level security;

-- Visitors only ever see approved entries; admins see everything.
create policy "Approved entries are publicly readable, admins see all"
  on guestbook_entries for select
  using (
    status = 'approved'
    or exists (select 1 from admin_profiles where id = auth.uid())
  );

-- Public submissions always land as 'pending' - the server route enforces
-- this too, but the check is repeated here so RLS holds even if the API
-- route is bypassed.
create policy "Anyone can submit a pending guestbook entry"
  on guestbook_entries for insert
  with check (status = 'pending');

-- Only admins can change status (approve/reject). No delete policy exists,
-- so entries can never be deleted through the public API surface.
create policy "Only admins can moderate guestbook entries"
  on guestbook_entries for update
  using (exists (select 1 from admin_profiles where id = auth.uid()))
  with check (exists (select 1 from admin_profiles where id = auth.uid()));
