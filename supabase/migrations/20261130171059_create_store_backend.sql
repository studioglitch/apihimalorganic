create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_en text not null,
  name_ne text not null,
  category text not null check (category in ('fruits', 'vegetables', 'himalayan', 'organic_foods', 'ayurvedic', 'pulses_grains', 'herbs_spices')),
  price numeric(12, 2) not null check (price >= 0),
  weight text not null,
  image_url text not null,
  origin text not null,
  origin_ne text not null,
  origin_en text not null,
  description_en text not null,
  description_ne text not null,
  stock_status text not null check (stock_status in ('In Stock', 'Seasonal', 'Pre-order')),
  is_active boolean not null default true,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (length(trim(customer_name)) > 0),
  customer_phone text not null check (length(trim(customer_phone)) > 0),
  customer_address text not null check (length(trim(customer_address)) > 0),
  customer_notes text not null default '',
  items jsonb not null check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) > 0),
  subtotal numeric(12, 2) not null check (subtotal >= 0),
  delivery_charge numeric(12, 2) not null check (delivery_charge in (0, 100)),
  total numeric(12, 2) not null check (total = subtotal + delivery_charge),
  payment_method text not null default 'COD' check (payment_method = 'COD'),
  status text not null default 'new' check (status in ('new', 'confirmed', 'delivered', 'cancelled')),
  created_at timestamptz not null default now()
);

create table public.wholesale_leads (
  id uuid primary key default gen_random_uuid(),
  shop_name text not null check (length(trim(shop_name)) > 0),
  owner_name text not null check (length(trim(owner_name)) > 0),
  location text not null,
  phone text not null check (length(trim(phone)) > 0),
  categories jsonb not null check (jsonb_typeof(categories) = 'array'),
  monthly_volume text not null,
  notes text not null default '',
  created_at timestamptz not null default now()
);

create index products_active_created_idx on public.products (is_active, created_at desc);
create index orders_created_at_idx on public.orders (created_at desc);
create index wholesale_leads_created_at_idx on public.wholesale_leads (created_at desc);

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger products_set_updated_at
before update on public.products
for each row execute function public.set_updated_at();

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.wholesale_leads enable row level security;

revoke all on public.products, public.orders, public.wholesale_leads from public, anon, authenticated;
grant usage on schema public to anon, authenticated, service_role;
grant select on public.products to anon, authenticated;
grant insert (
  customer_name, customer_phone, customer_address, customer_notes, items,
  subtotal, delivery_charge, total, payment_method, status
) on public.orders to anon, authenticated;
grant insert (
  shop_name, owner_name, location, phone, categories, monthly_volume, notes
) on public.wholesale_leads to anon, authenticated;
grant select, insert, update, delete on public.products, public.orders, public.wholesale_leads to service_role;

create policy products_public_read_active
on public.products for select to anon, authenticated
using (is_active);

create policy orders_public_insert_new_cod
on public.orders for insert to anon, authenticated
with check (
  status = 'new'
  and payment_method = 'COD'
  and total = subtotal + delivery_charge
  and delivery_charge in (0, 100)
);

create policy wholesale_public_insert
on public.wholesale_leads for insert to anon, authenticated
with check (true);
