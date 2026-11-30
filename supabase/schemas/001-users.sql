-- Users table
create table if not exists public.users (
  id uuid references auth.users on delete cascade not null primary key,
  email text not null,
  full_name text,
  avatar_url text,
  role user_role enum ('customer', 'admin', 'seller') default 'customer',
  email_verified boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Profiles table
create table if not exists public.profiles (
  id uuid references public.users on delete cascade not null primary key,
  user_id uuid unique references public.users on delete cascade,
  display_name text,
  bio text,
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

-- Product categories table
create table if not exists public.product_categories (
  id uuid default uuid_generate_v4() primary key,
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

-- Products table
create table if not exists public.products (
  id uuid default uuid_generate_v4() primary key,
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
  metadata jsonb default '{"min_age": 0, "max_age": 100}',
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Product images table
create table if not exists public.product_images (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid references public.products on delete cascade not null,
  url text not null,
  alt_text text,
  is_primary boolean default false,
  order_index integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Product files table
create table if not exists public.product_files (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid references public.products on delete cascade not null,
  storage_path text not null,
  file_name text not null,
  file_size integer,
  mime_type text,
  is_password_protected boolean default false,
  password_hash text,
  download_count integer default 0,
  max_downloads integer,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Orders table
create table if not exists public.orders (
  id uuid default uuid_generate_v4() primary key,
  buyer_id uuid references public.users on delete cascade not null,
  seller_id uuid references public.users on delete cascade not null,
  status order_status enum ('pending', 'processing', 'completed', 'refunded', 'cancelled') default 'pending',
  payment_id text,
  payment_method payment_method_enum default 'stripe',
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

-- Order items table
create table if not exists public.order_items (
  id uuid default uuid_generate_v4() primary key,
  order_id uuid references public.orders on delete cascade not null,
  product_id uuid references public.products on delete cascade not null,
  price decimal(10,2) not null,
  quantity integer default 1,
  product_title text,
  product_slug text
);

-- Payments table
create table if not exists public.payments (
  id uuid default uuid_generate_v4() primary key,
  order_id uuid references public.orders on delete cascade not null,
  provider payment_provider_enum not null,
  provider_payment_id text not null,
  provider_status text not null,
  amount decimal(10,2) not null,
  currency text default 'USD',
  status payment_status_enum default 'pending',
  failure_reason text,
  receipt_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Coupons table
create table if not exists public.coupons (
  id uuid default uuid_generate_v4() primary key,
  code text unique not null,
  description text,
  type coupon_type_enum not null,
  value decimal(8,2) not null,
  max_uses integer,
  used_count integer default 0,
  min_purchase decimal(10,2) default 0,
  expires_at timestamp with time zone,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Reviews table
create table if not exists public.reviews (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid references public.products on delete cascade not null,
  buyer_id uuid references public.users on delete cascade not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  title text,
  comment text,
  is_verified_purchase boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Downloads table
create table if not exists public.downloads (
  id uuid default uuid_generate_v4() primary key,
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

-- Wishlists table
create table if not exists public.wishlists (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users on delete cascade not null,
  product_id uuid references public.products on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  unique(user_id, product_id)
);

-- Admin users table
create table if not exists public.admin_users (
  id uuid references auth.users on delete cascade not null primary key,
  email text not null,
  role admin_role enum ('super', 'manager', 'support') default 'manager',
  permissions jsonb default '{"products": true, "orders": true, "users": true, "settings": true}',
  is_active boolean default true,
  last_login_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Site settings table
create table if not exists public.site_settings (
  id uuid default uuid_generate_v4() primary key,
  key text unique not null,
  value text,
  type setting_type_enum default 'string',
  description text,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable RLS
alter table public.users enable row level security;
alter table public.profiles enable row level security;
alter table public.product_categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_files enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.coupons enable row level security;
alter table public.reviews enable row level security;
alter table public.downloads enable row level security;
alter table public.wishlists enable row level security;
alter table public.admin_users enable row level security;
alter table public.site_settings enable row level security;

-- RLS Policies
-- Users: Users can read their own profile, admins can read all
create policy "Users can read own profile" on public.users
  for select using (auth.uid() = id);

-- Profiles: Users can read own profile, admins can read all, users can update own
create policy "Users can read own profile" on public.profiles
  for select using (auth.uid() = user_id or auth.uid() = user_id::text::uuid);

-- etc... (continue with other policies)