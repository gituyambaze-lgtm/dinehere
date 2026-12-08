-- DineHere Stage 01 Public Website Foundation Migration
-- Aligned with DH-07 (Database Architecture & Schema) & DH-08 (Security Architecture).
-- Enforces strict tenant isolation, composite foreign keys, least-privilege grants, and RLS.

create extension if not exists pgcrypto;

-- 1. Core Tenants & Branches
create table if not exists public.tenants (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  slug text not null unique,
  name text not null,
  tagline text,
  description text not null default '',
  cuisines text[] not null default '{}',
  price_tier text not null default '$$' check (price_tier in ('$', '$$', '$$$', '$$$$')),
  verification_status text not null default 'unverified' check (verification_status in ('unverified', 'verified')),
  supports_reservations boolean not null default false,
  currency text not null default 'RWF',
  timezone text not null default 'Africa/Kigali',
  status text not null default 'draft' check (status in ('draft', 'active', 'suspended')),
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.branches (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete restrict,
  code text not null,
  slug text not null,
  name text not null,
  city text not null,
  neighborhood text not null,
  address text not null,
  timezone text not null default 'Africa/Kigali',
  latitude double precision,
  longitude double precision,
  enabled_modes text[] not null default '{dine_in}' check (enabled_modes <@ array['dine_in','takeaway','delivery']),
  amenities text[] not null default '{}',
  accessibility_features text[] not null default '{}',
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (tenant_id, id),
  unique (tenant_id, code),
  unique (tenant_id, slug)
);

create table if not exists public.branch_operating_hours (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  branch_id uuid not null,
  day_of_week smallint not null check (day_of_week between 0 and 6),
  open_time text not null,
  close_time text not null,
  is_closed boolean not null default false,
  unique (tenant_id, branch_id, day_of_week),
  foreign key (tenant_id, branch_id) references public.branches(tenant_id, id) on delete cascade
);

create table if not exists public.branch_exceptional_closures (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  branch_id uuid not null,
  closure_date date not null,
  reason text not null default '',
  is_closed boolean not null default true,
  open_time text,
  close_time text,
  unique (tenant_id, branch_id, closure_date),
  foreign key (tenant_id, branch_id) references public.branches(tenant_id, id) on delete cascade
);

-- 2. Media & Published Catalog
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete restrict,
  branch_id uuid,
  storage_key text not null,
  public_url text not null,
  alt_text text not null,
  rights_status text not null default 'pending' check (rights_status in ('pending', 'approved', 'revoked')),
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  foreign key (tenant_id, branch_id) references public.branches(tenant_id, id) on delete set null
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete restrict,
  name text not null,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  unique (tenant_id, id)
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete restrict,
  category_id uuid not null,
  code text not null,
  name text not null,
  description text not null default '',
  allergen_note text not null default 'Allergen details unverified — please confirm with restaurant staff.',
  allergen_status text not null default 'unknown' check (allergen_status in ('verified', 'contains', 'free_of', 'unknown')),
  prep_minutes integer check (prep_minutes is null or prep_minutes > 0),
  dietary_tags text[] not null default '{}',
  is_featured boolean not null default false,
  is_published boolean not null default false,
  published_at timestamptz,
  archived_at timestamptz,
  unique (tenant_id, id),
  unique (tenant_id, code),
  foreign key (tenant_id, category_id) references public.categories(tenant_id, id) on delete restrict
);

create table if not exists public.variants (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  product_id uuid not null,
  code text not null,
  name text not null,
  base_price_minor bigint not null check (base_price_minor >= 0),
  currency text not null default 'RWF',
  available_modes text[] not null default '{dine_in}' check (available_modes <@ array['dine_in','takeaway','delivery']),
  is_available boolean not null default true,
  unique (tenant_id, product_id, code),
  unique (tenant_id, id),
  foreign key (tenant_id, product_id) references public.products(tenant_id, id) on delete cascade
);

create table if not exists public.branch_offers (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  branch_id uuid not null,
  variant_id uuid not null,
  mode text not null check (mode in ('dine_in', 'takeaway', 'delivery')),
  price_override_minor bigint check (price_override_minor is null or price_override_minor >= 0),
  is_available boolean not null default true,
  unique (tenant_id, branch_id, variant_id, mode),
  foreign key (tenant_id, branch_id) references public.branches(tenant_id, id) on delete cascade,
  foreign key (tenant_id, variant_id) references public.variants(tenant_id, id) on delete cascade
);

create table if not exists public.public_reviews (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete restrict,
  author_label text not null,
  rating smallint not null check (rating between 1 and 5),
  comment text not null,
  is_verified_order boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Subscription Plans & Entitlements (Public Configuration)
create table if not exists public.subscription_plans (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null,
  monthly_price_minor bigint check (monthly_price_minor is null or monthly_price_minor >= 0),
  currency text not null default 'RWF',
  branch_limit_label text not null,
  is_recommended boolean not null default false,
  is_published boolean not null default false,
  sort_order integer not null default 0
);

create table if not exists public.plan_features (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.subscription_plans(id) on delete cascade,
  feature_key text not null,
  feature_label text not null,
  included_value text not null,
  unique (plan_id, feature_key)
);

-- 4. Private Partnership Inquiries
create table if not exists public.partnership_requests (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  business_name text not null,
  contact_person text not null,
  email text,
  phone text,
  request_type text not null check (request_type in ('demo', 'onboarding', 'multi_branch_partnership', 'integration_inquiry')),
  restaurant_type text,
  branch_count text,
  city text,
  website text,
  service_modes text[] not null default '{}',
  goals text[] not null default '{}',
  challenges text[] not null default '{}',
  notes text,
  preferred_contact_time text,
  promotional_opt_in boolean not null default false,
  idempotency_key text not null unique,
  status text not null default 'received' check (status in ('received', 'reviewing', 'scheduled', 'closed')),
  created_at timestamptz not null default now(),
  constraint partnership_contact_required check (coalesce(nullif(trim(email), ''), nullif(trim(phone), '')) is not null)
);

-- 5. Legal Documents & Controlled Versions
create table if not exists public.legal_documents (
  id uuid primary key default gen_random_uuid(),
  policy_slug text not null unique,
  title text not null,
  description text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.legal_document_versions (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.legal_documents(id) on delete cascade,
  version text not null,
  status text not null check (status in ('draft', 'in_review', 'published', 'superseded')),
  effective_date date,
  published_at timestamptz,
  last_updated_at date not null default current_date,
  content_json jsonb not null,
  unique (document_id, version)
);

-- 6. Consent Preferences & Published Public Settings
create table if not exists public.consent_preferences (
  id uuid primary key default gen_random_uuid(),
  anonymous_subject_hash text not null,
  policy_version text not null,
  necessary boolean not null default true,
  functional boolean not null default false,
  analytics boolean not null default false,
  marketing boolean not null default false,
  recorded_at timestamptz not null default now()
);

create table if not exists public.published_public_settings (
  key text primary key,
  value_json jsonb not null,
  is_published boolean not null default false,
  updated_at timestamptz not null default now()
);

-- 7. Indexes
create index if not exists idx_tenants_published on public.tenants(slug) where is_published = true and status = 'active';
create index if not exists idx_branches_tenant_active on public.branches(tenant_id, is_active);
create index if not exists idx_products_tenant_published on public.products(tenant_id, is_published) where archived_at is null;
create index if not exists idx_legal_versions_status on public.legal_document_versions(document_id, status);

-- 8. Narrow Public View (Exposes only explicitly published, active records)
create or replace view public.public_restaurants_view as
select
  t.id,
  t.code,
  t.slug,
  t.name,
  t.tagline,
  t.description,
  t.cuisines,
  t.price_tier as "priceTier",
  t.verification_status as "verificationStatus",
  t.supports_reservations as "supportsReservations",
  t.is_published,
  t.updated_at as "updatedAt"
from public.tenants t
where t.is_published = true and t.status = 'active';

-- 9. Row Level Security (Deny by Default)
alter table public.tenants enable row level security;
alter table public.branches enable row level security;
alter table public.branch_operating_hours enable row level security;
alter table public.branch_exceptional_closures enable row level security;
alter table public.media_assets enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.variants enable row level security;
alter table public.branch_offers enable row level security;
alter table public.public_reviews enable row level security;
alter table public.subscription_plans enable row level security;
alter table public.plan_features enable row level security;
alter table public.partnership_requests enable row level security;
alter table public.legal_documents enable row level security;
alter table public.legal_document_versions enable row level security;
alter table public.consent_preferences enable row level security;
alter table public.published_public_settings enable row level security;

-- Public read policies restricted strictly to published & active rows
create policy "public_read_published_tenants" on public.tenants
  for select to anon, authenticated
  using (is_published = true and status = 'active');

create policy "public_read_active_branches" on public.branches
  for select to anon, authenticated
  using (
    is_active = true
    and exists (
      select 1 from public.tenants t
      where t.id = branches.tenant_id and t.is_published = true and t.status = 'active'
    )
  );

create policy "public_read_published_categories" on public.categories
  for select to anon, authenticated
  using (
    is_published = true
    and exists (
      select 1 from public.tenants t
      where t.id = categories.tenant_id and t.is_published = true and t.status = 'active'
    )
  );

create policy "public_read_published_products" on public.products
  for select to anon, authenticated
  using (
    is_published = true and archived_at is null
    and exists (
      select 1 from public.tenants t
      where t.id = products.tenant_id and t.is_published = true and t.status = 'active'
    )
  );

create policy "public_read_published_plans" on public.subscription_plans
  for select to anon, authenticated
  using (is_published = true);

create policy "public_read_published_legal_versions" on public.legal_document_versions
  for select to anon, authenticated
  using (status in ('published', 'superseded'));

create policy "public_read_published_settings" on public.published_public_settings
  for select to anon, authenticated
  using (is_published = true);

-- Partnership requests: ZERO public select/update/delete policies (private to authorized backend personnel only)

-- 10. Controlled RPC for Partnership Inquiry Submission
create or replace function public.submit_partnership_request(
  p_business_name text,
  p_contact_person text,
  p_email text,
  p_phone text,
  p_request_type text,
  p_restaurant_type text default null,
  p_branch_count text default null,
  p_city text default null,
  p_website text default null,
  p_service_modes text[] default '{}',
  p_goals text[] default '{}',
  p_challenges text[] default '{}',
  p_notes text default null,
  p_preferred_contact_time text default null,
  p_promotional_opt_in boolean default false,
  p_idempotency_key text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_ref text;
  v_key text;
begin
  if length(trim(coalesce(p_business_name, ''))) < 2 then
    raise exception 'Business name is required';
  end if;
  if length(trim(coalesce(p_contact_person, ''))) < 2 then
    raise exception 'Contact person is required';
  end if;
  if coalesce(nullif(trim(p_email), ''), nullif(trim(p_phone), '')) is null then
    raise exception 'Email or phone contact is required';
  end if;

  v_key := coalesce(nullif(trim(p_idempotency_key), ''), encode(gen_random_bytes(16), 'hex'));
  v_ref := 'PR-' || upper(substr(encode(gen_random_bytes(4), 'hex'), 1, 8));

  insert into public.partnership_requests (
    reference_code,
    business_name,
    contact_person,
    email,
    phone,
    request_type,
    restaurant_type,
    branch_count,
    city,
    website,
    service_modes,
    goals,
    challenges,
    notes,
    preferred_contact_time,
    promotional_opt_in,
    idempotency_key
  ) values (
    v_ref,
    trim(p_business_name),
    trim(p_contact_person),
    nullif(trim(p_email), ''),
    nullif(trim(p_phone), ''),
    p_request_type,
    nullif(trim(p_restaurant_type), ''),
    nullif(trim(p_branch_count), ''),
    nullif(trim(p_city), ''),
    nullif(trim(p_website), ''),
    coalesce(p_service_modes, '{}'),
    coalesce(p_goals, '{}'),
    coalesce(p_challenges, '{}'),
    left(coalesce(p_notes, ''), 500),
    nullif(trim(p_preferred_contact_time), ''),
    coalesce(p_promotional_opt_in, false),
    v_key
  );

  return jsonb_build_object('reference_code', v_ref, 'status', 'received');
end;
$$;

revoke all on function public.submit_partnership_request(
  text, text, text, text, text, text, text, text, text, text[], text[], text[], text, text, boolean, text
) from public;
grant execute on function public.submit_partnership_request(
  text, text, text, text, text, text, text, text, text, text[], text[], text[], text, text, boolean, text
) to anon, authenticated;
