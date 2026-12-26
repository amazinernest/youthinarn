create schema if not exists yarn;

create table yarn.users (
  id uuid primary key default gen_random_uuid(),
  email text not null, name text not null, password_hash text not null,
  role text not null default 'EDITOR' check (role in ('ADMIN','EDITOR')),
  active boolean not null default true, last_login_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create unique index users_email_idx on yarn.users(email);

create table yarn.sessions (
  id text primary key, user_id uuid not null references yarn.users(id) on delete cascade,
  expires_at timestamptz not null, user_agent text, created_at timestamptz not null default now()
);
create index sessions_user_idx on yarn.sessions(user_id);

create table yarn.media (
  id uuid primary key default gen_random_uuid(), filename text not null, mime text not null, size integer not null,
  width integer, height integer, data bytea not null,
  uploaded_by uuid references yarn.users(id) on delete set null, created_at timestamptz not null default now()
);
create index media_uploaded_by_idx on yarn.media(uploaded_by);

create table yarn.messages (
  id uuid primary key default gen_random_uuid(), reference text not null,
  kind text not null check (kind in ('CONTACT','VOLUNTEER','PARTNER','DONATE','NEWSLETTER')),
  status text not null default 'NEW' check (status in ('NEW','IN_PROGRESS','CLOSED','SPAM')),
  name text, email text not null, phone text, organisation text, subject text, message text,
  source_path text, ip_hash text, internal_notes text, email_notified boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create unique index messages_reference_idx on yarn.messages(reference);
create index messages_status_idx on yarn.messages(status, created_at);

create table yarn.posts (
  id uuid primary key default gen_random_uuid(), slug text not null, title text not null, category text not null,
  author_name text not null, excerpt text not null, body text not null, cover_image text, cover_alt text, external_url text,
  status text not null default 'DRAFT' check (status in ('DRAFT','PUBLISHED')), published_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create unique index posts_slug_idx on yarn.posts(slug);
create index posts_pub_idx on yarn.posts(status, published_at);

create table yarn.projects (
  id uuid primary key default gen_random_uuid(), slug text not null, title text not null,
  stage text not null default 'Current' check (stage in ('Current','Past')),
  tagline text, summary text not null, body text not null, location text, period text, partners text, highlight text, cover_image text,
  sort_order integer not null default 50, visible boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create unique index projects_slug_idx on yarn.projects(slug);

create table yarn.team_members (
  id uuid primary key default gen_random_uuid(), slug text not null, name text not null, role text not null,
  bio text, photo text, linkedin text, sort_order integer not null default 50, visible boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create unique index team_slug_idx on yarn.team_members(slug);

create table yarn.partners (
  id uuid primary key default gen_random_uuid(), name text not null, country text, website text, logo text,
  kind text not null default 'Member' check (kind in ('Member','Partner')),
  sort_order integer not null default 50, visible boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table yarn.gallery_items (
  id uuid primary key default gen_random_uuid(), image text not null, caption text,
  sort_order integer not null default 50, visible boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table yarn.publications (
  id uuid primary key default gen_random_uuid(), title text not null, kind text not null default 'Report', description text,
  url text, file text, year text, sort_order integer not null default 50, visible boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table yarn.testimonials (
  id uuid primary key default gen_random_uuid(), name text not null, role text, quote text not null, photo text,
  sort_order integer not null default 50, visible boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table yarn.settings (key text primary key, value text not null default '', updated_at timestamptz not null default now());

create table yarn.audit_log (
  id uuid primary key default gen_random_uuid(), user_id uuid references yarn.users(id) on delete set null,
  action text not null, entity text not null, entity_id text, detail text, created_at timestamptz not null default now()
);
create index audit_log_user_idx on yarn.audit_log(user_id);

-- Lock everything down: only the dedicated yarn_app role can read or write.
revoke all on schema yarn from public;
do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname = 'yarn' loop
    execute format('alter table yarn.%I enable row level security', t);
    execute format('revoke all on yarn.%I from anon, authenticated, public', t);
  end loop;
end $$;
