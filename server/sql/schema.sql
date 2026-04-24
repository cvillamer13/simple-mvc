CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0)
);

-- Run this block to repair existing tables where id has no default sequence.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_class
    WHERE relkind = 'S' AND relname = 'products_id_seq'
  ) THEN
    CREATE SEQUENCE products_id_seq;
  END IF;
END $$;

ALTER TABLE products
  ALTER COLUMN id SET DEFAULT nextval('products_id_seq');

SELECT setval(
  'products_id_seq',
  COALESCE((SELECT MAX(id) FROM products), 0) + 1,
  false
);
