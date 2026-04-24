import pool from "../config/db";
import { Product, ProductInput } from "../types/product";

export const getAllProducts = async (): Promise<Product[]> => {
  const result = await pool.query<Product>("SELECT id, name, price FROM products ORDER BY id ASC");
  return result.rows;
};

export const getProductById = async (id: number): Promise<Product | null> => {
  const result = await pool.query<Product>("SELECT id, name, price FROM products WHERE id = $1", [id]);
  return result.rows[0] ?? null;
};

export const createProduct = async (input: ProductInput): Promise<Product> => {
  const result = await pool.query<Product>(
    "INSERT INTO products (name, price) VALUES ($1, $2) RETURNING id, name, price",
    [input.name, input.price]
  );

  return result.rows[0];
};

export const updateProduct = async (id: number, input: ProductInput): Promise<Product | null> => {
  const result = await pool.query<Product>(
    "UPDATE products SET name = $1, price = $2 WHERE id = $3 RETURNING id, name, price",
    [input.name, input.price, id]
  );

  return result.rows[0] ?? null;
};

export const deleteProduct = async (id: number): Promise<boolean> => {
  const result = await pool.query("DELETE FROM products WHERE id = $1", [id]);
  return result.rowCount === 1;
};
