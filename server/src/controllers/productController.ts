import { Request, Response } from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  updateProduct
} from "../models/productModel";

const parseProductPayload = (body: unknown): { name: string; price: number } | null => {
  if (!body || typeof body !== "object") {
    return null;
  }

  const payload = body as { name?: unknown; price?: unknown };

  if (typeof payload.name !== "string" || payload.name.trim().length === 0) {
    return null;
  }

  const parsedPrice = Number(payload.price);
  if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
    return null;
  }

  return {
    name: payload.name.trim(),
    price: parsedPrice
  };
};

export const listProducts = async (_req: Request, res: Response): Promise<void> => {
  try {
    const products = await getAllProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products", error });
  }
};

export const getProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ message: "Invalid product id" });
      return;
    }

    const product = await getProductById(id);
    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch product", error });
  }
};

export const addProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const payload = parseProductPayload(req.body);
    if (!payload) {
      res.status(400).json({ message: "Invalid body. Expected: { name: string, price: number }" });
      return;
    }

    const created = await createProduct(payload);
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ message: "Failed to create product", error });
  }
};

export const editProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ message: "Invalid product id" });
      return;
    }

    const payload = parseProductPayload(req.body);
    if (!payload) {
      res.status(400).json({ message: "Invalid body. Expected: { name: string, price: number }" });
      return;
    }

    const updated = await updateProduct(id, payload);
    if (!updated) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update product", error });
  }
};

export const removeProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ message: "Invalid product id" });
      return;
    }

    const deleted = await deleteProduct(id);
    if (!deleted) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: "Failed to delete product", error });
  }
};
