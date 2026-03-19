-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Brands
create table brands (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  logo_url text,
  created_at timestamptz default now()
);

-- Models
create table models (
  id uuid primary key default uuid_generate_v4(),
  brand_id uuid references brands(id) on delete cascade not null,
  name text not null,
  slug text unique not null,
  created_at timestamptz default now()
);

-- Generations
create table generations (
  id uuid primary key default uuid_generate_v4(),
  model_id uuid references models(id) on delete cascade not null,
  name text not null,
  slug text unique not null,
  year_from integer not null,
  year_to integer,
  created_at timestamptz default now()
);

-- Products
create table products (
  id uuid primary key default uuid_generate_v4(),
  generation_id uuid references generations(id) on delete cascade not null,
  name text not null,
  description text not null default '',
  base_price numeric(10,2) not null,
  slug text unique not null,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Product variants (color + kit_type)
create table product_variants (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) on delete cascade not null,
  color text not null,
  kit_type text not null check (kit_type in ('front', 'rear', 'full', 'trunk')),
  price numeric(10,2) not null,
  sku text unique not null,
  stock_quantity integer not null default 0
);

-- Product images
create table product_images (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) on delete cascade not null,
  variant_id uuid references product_variants(id) on delete set null,
  url text not null,
  alt text not null default '',
  sort_order integer not null default 0
);

-- Reviews
create table reviews (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) on delete set null,
  author_name text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  text text not null,
  is_approved boolean default false,
  created_at timestamptz default now()
);

-- Orders
create table orders (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete set null,
  status text not null default 'pending' check (status in ('pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled')),
  total numeric(10,2) not null,
  customer_name text not null,
  customer_phone text not null,
  customer_email text not null,
  delivery_address text not null,
  delivery_company text not null default '',
  tracking_number text,
  promo_code_id uuid,
  discount_amount numeric(10,2) default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Order items
create table order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references orders(id) on delete cascade not null,
  variant_id uuid references product_variants(id) on delete set null,
  quantity integer not null check (quantity > 0),
  price numeric(10,2) not null
);

-- Promo codes
create table promo_codes (
  id uuid primary key default uuid_generate_v4(),
  code text unique not null,
  discount_type text not null check (discount_type in ('percent', 'fixed')),
  discount_value numeric(10,2) not null,
  valid_from timestamptz not null,
  valid_to timestamptz not null,
  usage_limit integer not null default 0,
  usage_count integer not null default 0,
  is_active boolean default true
);

-- FAQ
create table faq (
  id uuid primary key default uuid_generate_v4(),
  question text not null,
  answer text not null,
  sort_order integer not null default 0
);

-- Add foreign key for promo_code_id in orders
alter table orders add constraint orders_promo_code_id_fkey foreign key (promo_code_id) references promo_codes(id) on delete set null;

-- Indexes
create index idx_models_brand_id on models(brand_id);
create index idx_generations_model_id on generations(model_id);
create index idx_products_generation_id on products(generation_id);
create index idx_products_slug on products(slug);
create index idx_product_variants_product_id on product_variants(product_id);
create index idx_orders_status on orders(status);
create index idx_orders_created_at on orders(created_at desc);
create index idx_reviews_product_id on reviews(product_id);
create index idx_reviews_is_approved on reviews(is_approved);

-- Updated_at trigger
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger products_updated_at before update on products for each row execute function update_updated_at();
create trigger orders_updated_at before update on orders for each row execute function update_updated_at();
