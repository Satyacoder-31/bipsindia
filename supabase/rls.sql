-- ============================================================================
-- VIPS India — Row Level Security (RLS) Policies & Role Helpers
-- ============================================================================

-- Helper: return current authenticated user's role slug
create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select r.slug
  from public.profiles p
  join public.roles r on r.id = p.role_id
  where p.id = auth.uid()
  limit 1;
$$;

-- Helper: check if current user is any internal staff member
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.current_user_role() in ('super_admin', 'manager', 'inventory_staff', 'sales_staff'), false);
$$;

-- Helper: check if current user is super_admin or manager
create or replace function public.is_admin_or_manager()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.current_user_role() in ('super_admin', 'manager'), false);
$$;

-- Helper: return current buyer id
create or replace function public.current_buyer_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select id from public.buyers where profile_id = auth.uid() limit 1;
$$;

-- Enable RLS across all tables
alter table public.roles enable row level security;
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.collections enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.inventory_logs enable row level security;
alter table public.buyers enable row level security;
alter table public.addresses enable row level security;
alter table public.coupons enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.invoices enable row level security;
alter table public.quotes enable row level security;
alter table public.enquiries enable row level security;
alter table public.wishlists enable row level security;
alter table public.banners enable row level security;
alter table public.testimonials enable row level security;
alter table public.activity_logs enable row level security;
alter table public.settings enable row level security;

-- PUBLIC CATALOG & CMS READ ACCESS
create policy "Public read categories" on public.categories
  for select using (is_active = true or public.is_staff());

create policy "Public read collections" on public.collections
  for select using (true);

create policy "Public read published products" on public.products
  for select using (is_published = true or public.is_staff());

create policy "Public read active variants" on public.product_variants
  for select using (is_active = true or public.is_staff());

create policy "Public read active banners" on public.banners
  for select using (is_active = true or public.is_staff());

create policy "Public read active testimonials" on public.testimonials
  for select using (is_active = true or public.is_staff());

create policy "Public read public settings" on public.settings
  for select using (is_public = true or public.is_staff());

-- ROLES & PROFILES
create policy "Staff read roles" on public.roles
  for select using (public.is_staff() or slug = 'buyer');

create policy "Users read own profile or staff" on public.profiles
  for select using (id = auth.uid() or public.is_staff());

create policy "Users update own profile" on public.profiles
  for update using (id = auth.uid() or public.is_admin_or_manager());

create policy "Users insert own profile" on public.profiles
  for insert with check (id = auth.uid());

-- BUYERS & ADDRESSES
create policy "Buyers read own record or staff" on public.buyers
  for select using (profile_id = auth.uid() or public.is_staff());

create policy "Buyers register own record" on public.buyers
  for insert with check (profile_id = auth.uid());

create policy "Buyers update own details or staff" on public.buyers
  for update using (profile_id = auth.uid() or public.is_staff());

create policy "Buyers manage own addresses" on public.addresses
  for all using (buyer_id = public.current_buyer_id() or public.is_staff())
  with check (buyer_id = public.current_buyer_id() or public.is_staff());

-- WISHLISTS
create policy "Buyers manage own wishlist" on public.wishlists
  for all using (buyer_id = public.current_buyer_id() or public.is_staff())
  with check (buyer_id = public.current_buyer_id() or public.is_staff());

-- ORDERS, ORDER ITEMS, PAYMENTS, INVOICES
create policy "Buyers read own orders or staff" on public.orders
  for select using (buyer_id = public.current_buyer_id() or public.is_staff());

create policy "Approved buyers create orders" on public.orders
  for insert with check (
    buyer_id = public.current_buyer_id()
    and exists (
      select 1 from public.buyers b
      where b.id = public.current_buyer_id() and b.approval_status = 'approved'
    )
  );

create policy "Staff manage orders" on public.orders
  for update using (public.is_staff());

create policy "Buyers read own order items or staff" on public.order_items
  for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_id and (o.buyer_id = public.current_buyer_id() or public.is_staff())
    )
  );

create policy "Buyers insert own order items" on public.order_items
  for insert with check (
    exists (
      select 1 from public.orders o
      where o.id = order_id and o.buyer_id = public.current_buyer_id()
    )
  );

create policy "Buyers read own payments or staff" on public.payments
  for select using (buyer_id = public.current_buyer_id() or public.is_staff());

create policy "Buyers read own invoices or staff" on public.invoices
  for select using (buyer_id = public.current_buyer_id() or public.is_staff());

-- QUOTES & ENQUIRIES (Public submission allowed for lead capture)
create policy "Anyone can submit enquiry" on public.enquiries
  for insert with check (true);

create policy "Staff read/update enquiries" on public.enquiries
  for select using (public.is_staff());

create policy "Staff update enquiries" on public.enquiries
  for update using (public.is_staff());

create policy "Anyone can submit quote" on public.quotes
  for insert with check (true);

create policy "Buyers read own quotes or staff" on public.quotes
  for select using (buyer_id = public.current_buyer_id() or public.is_staff());

create policy "Staff manage quotes" on public.quotes
  for update using (public.is_staff());

-- INVENTORY, COUPONS, CMS, SETTINGS, AUDIT LOGS (Staff Scoped)
create policy "Inventory & admin manage products" on public.products
  for all using (public.current_user_role() in ('super_admin', 'manager', 'inventory_staff'))
  with check (public.current_user_role() in ('super_admin', 'manager', 'inventory_staff'));

create policy "Inventory & admin manage variants" on public.product_variants
  for all using (public.current_user_role() in ('super_admin', 'manager', 'inventory_staff'))
  with check (public.current_user_role() in ('super_admin', 'manager', 'inventory_staff'));

create policy "Staff read/write inventory logs" on public.inventory_logs
  for all using (public.is_staff())
  with check (public.is_staff());

create policy "Active coupons readable by authenticated buyers" on public.coupons
  for select using (is_active = true or public.is_staff());

create policy "Admin/Manager manage coupons" on public.coupons
  for all using (public.is_admin_or_manager())
  with check (public.is_admin_or_manager());

create policy "Admin/Manager manage CMS banners" on public.banners
  for all using (public.is_admin_or_manager())
  with check (public.is_admin_or_manager());

create policy "Admin/Manager manage CMS testimonials" on public.testimonials
  for all using (public.is_admin_or_manager())
  with check (public.is_admin_or_manager());

create policy "Staff insert activity logs" on public.activity_logs
  for insert with check (public.is_staff());

create policy "Admin/Manager read activity logs" on public.activity_logs
  for select using (public.is_admin_or_manager());

create policy "Super admin manage settings" on public.settings
  for all using (public.current_user_role() = 'super_admin')
  with check (public.current_user_role() = 'super_admin');
