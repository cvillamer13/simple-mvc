"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeProduct = exports.editProduct = exports.addProduct = exports.getProduct = exports.listProducts = void 0;
const productModel_1 = require("../models/productModel");
const parseProductPayload = (body) => {
    if (!body || typeof body !== "object") {
        return null;
    }
    const payload = body;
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
const listProducts = async (_req, res) => {
    try {
        const products = await (0, productModel_1.getAllProducts)();
        res.json(products);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch products", error });
    }
};
exports.listProducts = listProducts;
const getProduct = async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({ message: "Invalid product id" });
            return;
        }
        const product = await (0, productModel_1.getProductById)(id);
        if (!product) {
            res.status(404).json({ message: "Product not found" });
            return;
        }
        res.json(product);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch product", error });
    }
};
exports.getProduct = getProduct;
const addProduct = async (req, res) => {
    try {
        const payload = parseProductPayload(req.body);
        if (!payload) {
            res.status(400).json({ message: "Invalid body. Expected: { name: string, price: number }" });
            return;
        }
        const created = await (0, productModel_1.createProduct)(payload);
        res.status(201).json(created);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to create product", error });
    }
};
exports.addProduct = addProduct;
const editProduct = async (req, res) => {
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
        const updated = await (0, productModel_1.updateProduct)(id, payload);
        if (!updated) {
            res.status(404).json({ message: "Product not found" });
            return;
        }
        res.json(updated);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to update product", error });
    }
};
exports.editProduct = editProduct;
const removeProduct = async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({ message: "Invalid product id" });
            return;
        }
        const deleted = await (0, productModel_1.deleteProduct)(id);
        if (!deleted) {
            res.status(404).json({ message: "Product not found" });
            return;
        }
        res.status(204).send();
    }
    catch (error) {
        res.status(500).json({ message: "Failed to delete product", error });
    }
};
exports.removeProduct = removeProduct;
