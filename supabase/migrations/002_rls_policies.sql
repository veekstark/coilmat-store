-- Enable RLS on all tables
alter table brands enable row level security;
alter table models enable row level security;
alter table generations enable row level security;
alter table products enable row level security;
alter table product_variants enable row level security;
alter table product_images enable row level security;
alter table reviews enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table promo_codes enable row level security;
alter table faq enable row level security;

-- Public read access for catalog data
create policy "Public can view brands" on brands for select using (true);
create policy "Public can view models" on models for select using (true);
create policy "Public can view generations" on generations for select using (true);
create policy "Public can view active products" on products for select using (is_active = true);
create policy "Public can view variants" on product_variants for select using (true);
create policy "Public can view images" on product_images for select using (true);
create policy "Public can view approved reviews" on reviews for select using (is_approved = true);
create policy "Public can view FAQ" on faq for select using (true);

-- Orders: users can view own orders
create policy "Users can view own orders" on orders for select using (auth.uid() = user_id);
create policy "Users can create orders" on orders for insert with check (true);
create policy "Users can view own order items" on order_items for select using (
  exists (select 1 from orders where orders.id = order_items.order_id and orders.user_id = auth.uid())
);

-- Admin policies (using service role key bypasses RLS)
-- For authenticated admins, you'd create a separate role check
