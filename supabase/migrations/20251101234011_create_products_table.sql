/*
  # Create products table for sorting demo

  1. New Tables
    - `products`
      - `id` (uuid, primary key)
      - `name` (text) - Product name
      - `status` (text) - Product status (active, inactive, pending)
      - `price` (numeric) - Product price
      - `created_at` (timestamptz) - Creation date
      - `stock` (integer) - Stock quantity
      - `category` (text) - Product category
  
  2. Security
    - Enable RLS on `products` table
    - Add policy for public read access (demo purposes)
    - Add policy for authenticated users to insert/update/delete
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  price numeric NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  stock integer NOT NULL DEFAULT 0,
  category text NOT NULL,
  CHECK (status IN ('active', 'inactive', 'pending'))
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert products"
  ON products
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update products"
  ON products
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete products"
  ON products
  FOR DELETE
  TO authenticated
  USING (true);

INSERT INTO products (name, status, price, stock, category) VALUES
  ('Laptop Pro 15"', 'active', 1299.99, 45, 'Electronics'),
  ('Wireless Mouse', 'active', 29.99, 120, 'Electronics'),
  ('Office Chair', 'pending', 199.99, 15, 'Furniture'),
  ('Desk Lamp', 'active', 49.99, 80, 'Furniture'),
  ('USB-C Cable', 'inactive', 14.99, 0, 'Accessories'),
  ('Keyboard Mechanical', 'active', 89.99, 60, 'Electronics'),
  ('Monitor 27"', 'active', 399.99, 25, 'Electronics'),
  ('Notebook Set', 'pending', 12.99, 200, 'Stationery'),
  ('Pen Pack', 'active', 8.99, 350, 'Stationery'),
  ('Standing Desk', 'inactive', 599.99, 5, 'Furniture');
