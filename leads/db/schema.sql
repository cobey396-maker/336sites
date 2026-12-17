-- 336 Sites lead finder. Safe to run more than once.

create table if not exists leads (
  id                serial primary key,
  place_id          text not null unique,          -- Google place id, or demo:<n>
  name              text not null,
  phone_e164        text,                          -- +13365550123
  phone_display     text,                          -- (336) 555-0123
  address           text,
  website           text,
  maps_url          text,
  niche             text not null,                 -- what you searched for
  city              text not null,
  site_kind         text not null check (site_kind in ('none', 'social', 'outdated', 'ok')),
  score             smallint not null,             -- 3 best lead .. 0 has a fine site
  score_reason      text not null,                 -- short badge label
  site_issue        text,                          -- phrase used in the opener
  status            text not null default 'new'
                    check (status in ('new', 'sent', 'replied', 'interested', 'not_interested', 'do_not_contact')),
  notes             text not null default '',
  last_contacted_at timestamptz,
  status_changed_at timestamptz not null default now(),
  created_at        timestamptz not null default now()
);
create index if not exists leads_phone_idx on leads (phone_e164);
create index if not exists leads_status_idx on leads (status, last_contacted_at);

-- One carrier lookup per number, ever. Shared by every lead with that number.
create table if not exists phone_lookups (
  phone_e164   text primary key,
  line_type    text not null check (line_type in ('mobile', 'landline', 'voip', 'tollfree', 'unknown')),
  raw_type     text,
  carrier      text,
  looked_up_at timestamptz not null default now()
);

create table if not exists searches (
  id           serial primary key,
  niche        text not null,
  city         text not null,
  found_count  int not null default 0,
  new_count    int not null default 0,
  blocked_count int not null default 0,
  demo         boolean not null default false,
  created_at   timestamptz not null default now()
);

create table if not exists search_results (
  search_id integer not null references searches (id) on delete cascade,
  lead_id   integer not null references leads (id) on delete cascade,
  primary key (search_id, lead_id)
);

create table if not exists messages (
  id      serial primary key,
  lead_id integer not null references leads (id) on delete cascade,
  body    text not null,
  sent_at timestamptz not null default now()
);
create index if not exists messages_lead_idx on messages (lead_id, sent_at desc);

-- Numbers that asked not to be contacted. Checked on every search.
create table if not exists do_not_contact (
  phone_e164 text primary key,
  created_at timestamptz not null default now()
);
