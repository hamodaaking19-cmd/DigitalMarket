-- Initial schema migration for JAHEZ marketplace
-- This migration creates all the core tables for the digital products marketplace

-- Enable required extensions
create extension if not exists "pgcrypto";

-- ========================================
-- Users table
-- ========================================
create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  email_confirmed boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- ========================================
-- Profiles table
-- ========================================
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users on delete cascade not null unique,
  display_name text,
  bio text,
  avatar_url text,
  website text,
  location text,
  social_links jsonb default '{}',
  total_sales integer default 0,
  total_earnings decimal(12,2) default 0,
  rating decimal(3,2) default 0,
  review_count integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- ========================================
-- Product Categories table
-- ========================================
create table if not exists public.product_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  parent_id uuid references public.product_categories on delete set null,
  icon text,
  order_index integer default 0,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- ========================================
-- Products table
-- ========================================
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid references public.users on delete cascade not null,
  category_id uuid references public.product_categories on delete set null,
  title text not null,
  slug text unique not null,
  description text,
  price decimal(10,2) not null,
  currency text default 'USD',
  is_digital boolean default true,
  is_featured boolean default false,
  is_active boolean default true,
  download_count integer default 0,
  sale_count integer default 0,
  preview_image text,
  tags text[] default '{}',
  metadata jsonb default '{}',
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- ========================================
-- Product Images table
-- ========================================
create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products on delete cascade not null,
  url text not null,
  alt_text text,
  is_primary boolean default false,
  order_index integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- ========================================
-- Product Files table
-- ========================================
create table if not exists public.product_files (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products on delete cascade not null,
  storage_path text not null,
  file_name text not null,
  file_size integer,
  mime_type text,
  is_password_protected boolean default false,
  download_count integer default 0,
  max_downloads integer,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- ========================================
-- Orders table
-- ========================================
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid references public.users on delete cascade not null,
  seller_id uuid references public.users on delete cascade not null,
  status text default 'pending' check (status in ('pending', 'processing', 'completed', 'refunded', 'cancelled')),
  payment_id text,
  payment_method text default 'stripe',
  amount decimal(10,2) not null,
  currency text default 'USD',
  discount_amount decimal(10,2) default 0,
  tax_amount decimal(10,2) default 0,
  total_amount decimal(10,2) not null,
  stripe_payment_intent_id text unique,
  stripe_customer_id text,
  billing_info jsonb default '{}',
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- ========================================
-- Order Items table
-- ========================================
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders on delete cascade not null,
  product_id uuid references public.products on delete cascade not null,
  price decimal(10,2) not null,
  quantity integer default 1,
  product_title text,
  product_slug text
);

-- ========================================
-- Payments table
-- ========================================
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders on delete cascade not null,
  provider text not null,
  provider_payment_id text not null,
  provider_status text not null,
  amount decimal(10,2) not null,
  currency text default 'USD',
  status text default 'pending' check (status in ('pending', 'completed', 'failed', 'refunded')),
  failure_reason text,
  receipt_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- ========================================
-- Coupons table
-- ========================================
create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  description text,
  type text not null check (type in ('percentage', 'fixed_amount', 'free_shipping')),
  value decimal(8,2) not null,
  max_uses integer,
  used_count integer default 0,
  min_purchase decimal(10,2) default 0,
  expires_at timestamp with time zone,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- ========================================
-- Reviews table
-- ========================================
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products on delete cascade not null,
  buyer_id uuid references public.users on delete cascade not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  title text,
  comment text,
  is_verified_purchase boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- ========================================
-- Downloads table
-- ========================================
create table if not exists public.downloads (
  id uuid primary key default gen_random_uuid(),
  order_item_id uuid references public.order_items on delete cascade not null,
  buyer_id uuid references public.users on delete cascade not null,
  product_id uuid references public.products on delete cascade not null,
  file_id uuid references public.product_files on delete set null,
  download_url text,
  expires_at timestamp with time zone,
  times_downloaded integer default 0,
  last_accessed_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- ========================================
-- Wishlists table
-- ========================================
create table if not exists public.wishlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users on delete cascade not null,
  product_id uuid references public.products on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  unique(user_id, product_id)
);

-- ========================================
-- Admin Users table
-- ========================================
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  role text default 'manager' check (role in ('super', 'manager', 'support')),
  permissions jsonb default '{"products": true, "orders": true, "users": true, "settings": true}',
  is_active boolean default true,
  last_login_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- ========================================
-- Site Settings table
-- ========================================
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  value text,
  type text default 'string' check (type in ('string', 'number', 'boolean', 'json')),
  description text,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- ========================================
-- Indexes for performance
-- ========================================
create index idx_users_email on public.users(email);
create index idx_profiles_user_id on public.profiles(user_id);
create index idx_products_seller_id on public.products(seller_id);
create index idx_products_category_id on public.products(category_id);
create index idx_products_slug on public.products(slug);
create index idx_products_is_active on public.products(is_active);
create index idx_product_images_product_id on public.product_images(product_id);
create index idx_product_files_product_id on public.product_files(product_id);
create index idx_orders_buyer_id on public.orders(buyer_id);
create index idx_orders_seller_id on public.orders(seller_id);
create index idx_orders_status on public.orders(status);
create index idx_order_items_order_id on public.order_items(order_id);
create index idx_order_items_product_id on public.order_items(product_id);
create index idx_payments_order_id on public.payments(order_id);
create index idx_payments_provider_status on public.payments(provider, status);
create index idx_coupons_code on public.coupons(code);
create index idx_coupons_active on public.coupons(is_active);
create index idx_reviews_product_id on public.reviews(product_id);
create index idx_reviews_buyer_id on public.reviews(buyer_id);
create index idx_downloads_buyer_id on public.downloads(buyer_id);
create index idx_downloads_product_id on public.downloads(product_id);
create index idx_wishlists_user_id on public.wishlists(user_id);
create index idx_wishlists_product_id on public.wishlists(product_id);
create index idx_admin_users_email on public.admin_users(email);
create index idx_site_settings_key on public.site_settings(key);

-- ========================================
-- Row Level Security (RLS)
-- ========================================

-- Users RLS
alter table public.users enable row level security;
create policy "Users can read own profile" on public.users
  for select using (auth.uid() = id);

-- Profiles RLS
alter table public.profiles enable row level security;
create policy "Public can read profiles" on public.profiles
  for select using (true);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = user_id);

-- Product Categories RLS
alter table public.product_categories enable row level security;
create policy "Public can read active categories" on public.product_categories
  for select using (is_active = true);

-- Products RLS
alter table public.products enable row level security;
create policy "Public can read active products" on public.products
  for select using (is_active = true);
create policy "Sellers can manage own products" on public.products
  for all using (seller_id = auth.uid());
create policy "Customers can purchase products" on public.products
  for select using (is_active = true and is_digital = true);

-- Product Images RLS
alter table public.product_images enable row level security;
create policy "Public can read product images" on public.product_images
  for select using (true);

-- Product Files RLS
alter table public.product_files enable row level security;
create policy "Sellers can manage own files" on public.product_files
  for all using (product_id in (select id from public.products where seller_id = auth.uid()));
create policy "Customers can view file info" on public.product_files
  for select using (true);

-- Orders RLS
alter table public.orders enable row level security;
create policy "Users can read own orders" on public.orders
  for select using (auth.uid() = buyer_id or auth.uid() = seller_id);
create policy "Users can create orders" on public.orders
  for insert with check (auth.uid() = buyer_id);

-- Order Items RLS
alter table public.order_items enable row level security;
create policy "Users can read own order items" on public.order_items
  for select using (auth.uid() in (select buyer_id from public.orders where id = order_id));
create policy "Sellers can read own order items" on public.order_items
  for select using (auth.uid() in (select seller_id from public.orders where id = order_id));

-- Payments RLS
alter table public.payments enable row level security;
create policy "Users can read own payments" on public.payments
  for select using (auth.uid() in (select buyer_id from public.orders where id = order_id));
create policy "Admins can manage payments" on public.payments
  for all using (true);

-- Coupons RLS
alter table public.coupons enable row level security;
create policy "Public can read active coupons" on public.coupons
  for select using (is_active = true);

-- Reviews RLS
alter table public.reviews enable row level security;
create policy "Public can read reviews" on public.reviews
  for select using (true);
create policy "Customers can create reviews" on public.reviews
  for insert with check (auth.uid() = buyer_id);

-- Downloads RLS
alter table public.downloads enable row level security;
create policy "Users can read own downloads" on public.downloads
  for select using (auth.uid() = buyer_id);
create policy "Sellers can read downloads of own products" on public.downloads
  for select using (product_id in (select id from public.products where seller_id = auth.uid()));

-- Wishlists RLS
alter table public.wishlists enable row level security;
create policy "Users can manage own wishlists" on public.wishlists
  for all using (auth.uid() = user_id);
create policy "Public can read wishlists" on public.wishlists
  for select using (true);

-- Admin Users RLS
alter table public.admin_users enable row level security;
create policy "Admins can read own profile" on public.admin_users
  for select using (auth.uid() = id);
create policy "Super admins can manage" on public.admin_users
  for all using (true);

-- Site Settings RLS
alter table public.site_settings enable row level security;
create policy "Public can read site settings" on public.site_settings
  for select using (true);
create policy "Admins can update site settings" on public.site_settings
  for all using (true);

-- ========================================
-- Triggers for updated_at
-- ========================================
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language 'plpgsql';

create trigger handle_users_updated_at
  before update on public.users
  for each row
  execute function public.handle_updated_at();

create trigger handle_profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();

create trigger handle_product_categories_updated_at
  before update on public.product_categories
  for each row
  execute function public.handle_updated_at();

create trigger handle_products_updated_at
  before update on public.products
  for each row
  execute function public.handle_updated_at();

create trigger handle_product_images_updated_at
  before update on public.product_images
  for each row
  execute function public.handle_updated_at();

create trigger handle_product_files_updated_at
  before update on public.product_files
  for each row
  execute function public.handle_updated_at();

create trigger handle_orders_updated_at
  before update on public.orders
  for each row
  execute function public.handle_updated_at();

create trigger handle_order_items_updated_at
  before update on public.order_items
  for each row
  execute function public.handle_updated_at();

create trigger handle_payments_updated_at
  before update on public.payments
  for each row
  execute function public.handle_updated_at();

create trigger handle_coupons_updated_at
  before update on public.coupons
  for each row
  execute function public.handle_updated_at();

create trigger handle_reviews_updated_at
  before update on public.reviews
  for each row
  execute function public.handle_updated_at();

create trigger handle_downloads_updated_at
  before update on public.downloads
  for each row
  execute function public.handle_updated_at();

create trigger handle_wishlists_updated_at
  before update on public.wishlists
  for each row
  execute function public.handle_updated_at();

create trigger handle_admin_users_updated_at
  before update on public.admin_users
  for each row
  execute function public.handle_updated_at();

create trigger handle_site_settings_updated_at
  before update on public.site_settings
  for each row
  execute function public.handle_updated_at();

-- ========================================
-- Default site settings
-- ========================================
insert into public.site_settings (key, value, type, description) values
  ('site_name', 'JAHEZ', 'string', 'Site name'),
  ('site_description', 'Global Digital Products Marketplace', 'string', 'Site description'),
  ('currency_default', 'USD', 'string', 'Default currency'),
  ('currency_supported', '["USD", "EUR", "GBP", "JOD"]', 'json', 'Supported currencies'),
  ('site_theme', 'light', 'string', 'Default theme'),
  ('maintenance_mode', 'false', 'boolean', 'Maintenance mode'),
  ('email_from', 'no-reply@jahez.com', 'string', 'Default email sender');

grant all on all tables in schema public to authenticated;
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to authenticated;
grant usage, select on all sequences in schema public to service_role;