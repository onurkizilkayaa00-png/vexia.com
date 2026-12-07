-- The Vexia veritabanı şeması (Supabase / Postgres)
-- Supabase > SQL Editor > New query içine yapıştırıp "Run" ile çalıştırılır.
-- Tekrar çalıştırılması güvenlidir (var olan tabloları bozmaz).

-- 1) Haber kaynakları (RSS akışları)
create table if not exists public.sources (
  id          bigint generated always as identity primary key,
  name        text not null,                 -- örn. "BBC News"
  site_url    text not null,
  feed_url    text not null unique,          -- RSS adresi
  lang        text not null,                 -- kaynağın dili: en, tr, de, fr, es, pt, ar
  country     text,                          -- yerel kaynaklarda ülke kodu: TR, DE...; global kaynaklarda boş
  scope       text not null default 'world', -- world | local | entertainment
  category    text,                          -- varsayılan kategori (politics, economy, tech...)
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

-- 2) RSS'ten gelen ham haberler (robotun hammaddesi; sitede gösterilmez)
create table if not exists public.raw_items (
  id           bigint generated always as identity primary key,
  source_id    bigint not null references public.sources(id) on delete cascade,
  url          text not null unique,
  title        text not null,
  description  text,
  image_url    text,
  published_at timestamptz,
  fetched_at   timestamptz not null default now(),
  story_id     uuid                           -- hangi habere dönüştüğü
);
create index if not exists raw_items_published_idx on public.raw_items (published_at desc);

-- 3) Haberler (dilden bağımsız ortak bilgiler)
create table if not exists public.stories (
  id            uuid primary key default gen_random_uuid(),
  scope         text not null,                -- world | local | entertainment
  country       text,                         -- local haberlerde ülke kodu
  category      text not null,                -- politics, economy, entertainment, tech...
  importance    smallint not null default 50, -- 0-100, flaş haber puanı
  image_url     text,
  image_focus_x real default 0.5,             -- görselin önemli noktası (0-1)
  image_focus_y real default 0.4,
  image_credit  text,
  sources       jsonb not null default '[]'::jsonb, -- [{ "name": "...", "url": "..." }]
  source_count  smallint not null default 1,
  indexable     boolean not null default false,     -- 2+ kaynak varsa Google'a açılır
  status        text not null default 'published', -- draft | published | hidden
  published_at  timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists stories_feed_idx on public.stories (status, scope, country, published_at desc);
create index if not exists stories_importance_idx on public.stories (status, importance desc, published_at desc);

-- 4) Haberlerin dil versiyonları
create table if not exists public.story_translations (
  story_id    uuid not null references public.stories(id) on delete cascade,
  lang        text not null,
  slug        text not null,
  title       text not null,
  summary     text not null,                  -- kısa özet
  tag         text,                           -- kırmızı etiket (örn. "MUST WATCH")
  body        text,                           -- "Read full story" metni (okununca yazılabilir)
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  primary key (story_id, lang),
  unique (lang, slug)
);

-- 5) YouTube Shorts (ana sayfadaki 50 kutu)
create table if not exists public.shorts (
  video_id     text primary key,
  channel_id   text not null,
  channel_name text not null,
  category     text not null,                 -- fishing, news, sports, finance, crypto...
  title        text not null,
  published_at timestamptz,
  fetched_at   timestamptz not null default now()
);
create index if not exists shorts_recent_idx on public.shorts (category, published_at desc);
-- Video başlıklarının çevirileri: { "tr": "...", "de": "..." }
alter table public.shorts add column if not exists titles jsonb;
-- Videonun dili (dile özel kanallar: tr, de, fr...; diğerleri en)
alter table public.shorts add column if not exists lang text;

-- 6) Robotun çalışma kaydı (hata ayıklama için)
create table if not exists public.robot_runs (
  id          bigint generated always as identity primary key,
  started_at  timestamptz not null default now(),
  finished_at timestamptz,
  ok          boolean,
  summary     jsonb
);

-- ---------- Güvenlik ----------
-- Tüm tablolar varsayılan olarak kapalı (RLS). Site yalnızca yayınlanmış haberleri OKUYABİLİR.
-- Robot "secret" anahtarla çalışır ve her şeyi yazabilir.
alter table public.sources            enable row level security;
alter table public.raw_items          enable row level security;
alter table public.stories            enable row level security;
alter table public.story_translations enable row level security;
alter table public.shorts             enable row level security;
alter table public.robot_runs         enable row level security;

grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant select on public.stories, public.story_translations, public.shorts to anon, authenticated;

drop policy if exists "public read published stories" on public.stories;
create policy "public read published stories" on public.stories
  for select to anon, authenticated using (status = 'published');

drop policy if exists "public read translations" on public.story_translations;
create policy "public read translations" on public.story_translations
  for select to anon, authenticated
  using (exists (select 1 from public.stories s where s.id = story_id and s.status = 'published'));

drop policy if exists "public read shorts" on public.shorts;
create policy "public read shorts" on public.shorts
  for select to anon, authenticated using (true);

-- Gündemdeki isimlerin biyografileri (robot yazar, site okur)
create table if not exists public.people (
  slug        text primary key,
  name        text not null,
  wiki_title  text unique,
  wiki_url    text,
  image_url   text,
  born        text,
  country     text,
  category    text not null default 'world',
  bios        jsonb not null,             -- { "en": {name, role, summary, body}, "tr": {...}, ... }
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists people_recent_idx on public.people (category, created_at desc);
alter table public.people enable row level security;
drop policy if exists "people are public" on public.people;
create policy "people are public" on public.people for select using (true);
grant select on public.people to anon, authenticated;
grant all on public.people to service_role;

-- Günün şiirleri (robot Vikikaynak'tan alır; yalnızca telifsiz şairler)
create table if not exists public.daily_poems (
  slug        text primary key,
  lang        text not null,
  title       text not null,
  poet        text not null,
  poet_slug   text not null,
  text        text not null,
  intro       text,
  theme       text,
  source_url  text unique not null,
  shown_on    date not null,
  created_at  timestamptz not null default now()
);
create index if not exists daily_poems_lang_idx on public.daily_poems (lang, shown_on desc);
alter table public.daily_poems enable row level security;
drop policy if exists "daily poems are public" on public.daily_poems;
create policy "daily poems are public" on public.daily_poems for select using (true);
grant select on public.daily_poems to anon, authenticated;
grant all on public.daily_poems to service_role;
