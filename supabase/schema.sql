-- ============================================================================
-- VIPS India — B2B Wholesale Kurti Platform
-- Complete Supabase PostgreSQL Schema
-- ============================================================================

create extension if not exists "pgcrypto";

-- Helper trigger function for updated_at
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- 1. ROLES
create table if not exists public.roles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null check (slug in ('super_admin', 'manager', 'inventory_staff', 'sales_staff', 'buyer')),
  name text not null,
  permissions jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

-- 2. PROFILES (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text not null,
  phone text,
  role_id uuid references public.roles(id),
  avatar_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

-- 3. CATEGORIES
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now())
);

-- 4. COLLECTIONS
create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text,
  eyebrow text,
  description text,
  image_url text,
  moq_note text,
  starting_price numeric(10, 2) not null default 0,
  is_featured boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

-- 5. PRODUCTS
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  sku text unique not null,
  slug text unique not null,
  name text not null,
  category_id uuid references public.categories(id) on delete set null,
  collection_id uuid references public.collections(id) on delete set null,
  fabric text not null,
  color text not null,
  color_hex text,
  occasion text,
  pack_label text not null,
  pcs_per_pack integer not null default 5 check (pcs_per_pack > 0),
  moq_packs integer not null default 1 check (moq_packs > 0),
  base_price numeric(10, 2) not null check (base_price >= 0),
  mrp numeric(10, 2) not null check (mrp >= 0),
  tier_pricing jsonb not null default '[]'::jsonb,
  hsn_code text not null default '6204',
  gst_rate numeric(5, 2) not null default 5.00,
  gsm text,
  embroidery text,
  length_inches text,
  care text,
  description text,
  images jsonb not null default '[]'::jsonb,
  video_url text,
  is_new_arrival boolean not null default false,
  is_best_seller boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_products_slug on public.products(slug);
create index if not exists idx_products_sku on public.products(sku);
create index if not exists idx_products_category on public.products(category_id);
create index if not exists idx_products_collection on public.products(collection_id);

create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.handle_updated_at();

-- 6. PRODUCT VARIANTS
create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  variant_sku text unique not null,
  size text not null,
  color text not null,
  fabric text not null,
  stock_qty integer not null default 0 check (stock_qty >= 0),
  low_stock_threshold integer not null default 15,
  barcode text,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_variants_product on public.product_variants(product_id);
create index if not exists idx_variants_low_stock on public.product_variants(stock_qty);

create trigger trg_variants_updated_at
  before update on public.product_variants
  for each row execute function public.handle_updated_at();

-- 7. INVENTORY LOGS
create table if not exists public.inventory_logs (
  id uuid primary key default gen_random_uuid(),
  variant_id uuid not null references public.product_variants(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  change_qty integer not null,
  previous_qty integer not null,
  new_qty integer not null,
  reason text not null,
  performed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_inventory_logs_product on public.inventory_logs(product_id, created_at desc);

-- 8. BUYERS (B2B Wholesale Accounts)
create table if not exists public.buyers (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid unique not null references public.profiles(id) on delete cascade,
  business_name text not null,
  gstin text,
  pan_number text,
  is_unregistered_boutique boolean not null default false,
  city text not null,
  state text not null,
  business_address text not null,
  shop_photo_url text,
  approval_status text not null default 'pending' check (approval_status in ('pending', 'approved', 'rejected', 'suspended')),
  approved_by uuid references public.profiles(id) on delete set null,
  approved_at timestamptz,
  credit_limit numeric(12, 2) not null default 0,
  outstanding_balance numeric(12, 2) not null default 0,
  custom_discount_pct numeric(5, 2) not null default 0,
  tags text[] not null default '{}',
  preferred_transporter text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_buyers_status on public.buyers(approval_status);
create index if not exists idx_buyers_gstin on public.buyers(gstin);

create trigger trg_buyers_updated_at
  before update on public.buyers
  for each row execute function public.handle_updated_at();

-- 9. ADDRESSES
create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references public.buyers(id) on delete cascade,
  label text not null default 'Main Boutique',
  recipient_name text not null,
  phone text not null,
  line1 text not null,
  line2 text,
  city text not null,
  state text not null,
  pincode text not null,
  transporter_preference text,
  is_default boolean not null default false,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_addresses_buyer on public.addresses(buyer_id);

-- 10. COUPONS
create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  description text,
  discount_type text not null check (discount_type in ('percentage', 'fixed')),
  discount_value numeric(10, 2) not null check (discount_value > 0),
  min_order_amount numeric(10, 2) not null default 0,
  max_uses integer,
  used_count integer not null default 0,
  valid_from timestamptz,
  valid_until timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now())
);

-- 11. ORDERS
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  buyer_id uuid not null references public.buyers(id) on delete restrict,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'packed', 'dispatched', 'delivered', 'cancelled', 'returned')),
  payment_method text not null check (payment_method in ('razorpay', 'bank_transfer', 'cod', 'credit_terms')),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'partial', 'paid', 'refunded')),
  subtotal numeric(12, 2) not null,
  discount_amount numeric(12, 2) not null default 0,
  gst_amount numeric(12, 2) not null default 0,
  shipping_amount numeric(12, 2) not null default 0,
  total_amount numeric(12, 2) not null,
  coupon_code text,
  shipping_address jsonb not null,
  billing_gstin text,
  transporter_name text,
  lr_number text,
  dispatched_at timestamptz,
  delivered_at timestamptz,
  internal_notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_orders_buyer on public.orders(buyer_id, created_at desc);
create index if not exists idx_orders_status on public.orders(status);

create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.handle_updated_at();

-- 12. ORDER ITEMS
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  sku text not null,
  product_name text not null,
  pack_label text not null,
  pcs_per_pack integer not null,
  pack_count integer not null,
  total_pieces integer not null,
  unit_price numeric(10, 2) not null,
  line_total numeric(12, 2) not null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_order_items_order on public.order_items(order_id);

-- 13. PAYMENTS
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  buyer_id uuid not null references public.buyers(id) on delete restrict,
  gateway text not null check (gateway in ('razorpay', 'neft_rtgs', 'cod', 'credit')),
  gateway_payment_id text,
  gateway_order_id text,
  amount numeric(12, 2) not null,
  currency text not null default 'INR',
  status text not null default 'pending' check (status in ('pending', 'captured', 'failed', 'refunded')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

-- 14. INVOICES
create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  invoice_number text unique not null,
  order_id uuid unique not null references public.orders(id) on delete cascade,
  buyer_id uuid not null references public.buyers(id) on delete restrict,
  buyer_gstin text,
  place_of_supply text not null,
  cgst_amount numeric(12, 2) not null default 0,
  sgst_amount numeric(12, 2) not null default 0,
  igst_amount numeric(12, 2) not null default 0,
  total_amount numeric(12, 2) not null,
  pdf_url text,
  issued_at timestamptz not null default timezone('utc', now())
);

-- 15. QUOTES
create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  quote_number text unique not null,
  buyer_id uuid references public.buyers(id) on delete set null,
  contact_name text not null,
  business_name text not null,
  phone text not null,
  city_state text,
  items jsonb not null default '[]'::jsonb,
  estimated_pieces integer,
  private_label_requested boolean not null default false,
  quoted_total numeric(12, 2),
  status text not null default 'new' check (status in ('new', 'quoted', 'accepted', 'converted', 'declined')),
  converted_order_id uuid references public.orders(id) on delete set null,
  notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_quotes_updated_at
  before update on public.quotes
  for each row execute function public.handle_updated_at();

-- 16. ENQUIRIES
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text not null,
  subject text,
  message text not null,
  status text not null default 'open' check (status in ('open', 'in_progress', 'resolved')),
  created_at timestamptz not null default timezone('utc', now())
);

-- 17. WISHLISTS
create table if not exists public.wishlists (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references public.buyers(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now()),
  unique (buyer_id, product_id)
);

-- 18. BANNERS (CMS)
create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  slot text not null default 'hero',
  eyebrow text,
  title text not null,
  subtitle text,
  image_url text not null,
  cta_label text,
  cta_url text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

-- 19. TESTIMONIALS (CMS)
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  store_name text not null,
  city text,
  quote text not null,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

-- 20. ACTIVITY LOGS (Audit Trail)
create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  actor_name text,
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_activity_logs_created on public.activity_logs(created_at desc);

-- 21. SETTINGS
create table if not exists public.settings (
  key text primary key,
  value jsonb not null,
  is_public boolean not null default false,
  updated_at timestamptz not null default timezone('utc', now())
);
