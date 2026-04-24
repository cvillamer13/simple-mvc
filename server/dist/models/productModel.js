"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.createProduct = exports.getProductById = exports.getAllProducts = void 0;
const db_1 = __importDefault(require("../config/db"));
const getAllProducts = async () => {
    const result = await db_1.default.query("SELECT id, name, price FROM products ORDER BY id ASC");
    return result.rows;
};
exports.getAllProducts = getAllProducts;
const getProductById = async (id) => {
    const result = await db_1.default.query("SELECT id, name, price FROM products WHERE id = $1", [id]);
    return result.rows[0] ?? null;
};
exports.getProductById = getProductById;
const createProduct = async (input) => {
    const result = await db_1.default.query("INSERT INTO products (name, price) VALUES ($1, $2) RETURNING id, name, price", [input.name, input.price]);
    return result.rows[0];
};
exports.createProduct = createProduct;
const updateProduct = async (id, input) => {
    const result = await db_1.default.query("UPDATE products SET name = $1, price = $2 WHERE id = $3 RETURNING id, name, price", [input.name, input.price, id]);
    return result.rows[0] ?? null;
};
exports.updateProduct = updateProduct;
const deleteProduct = async (id) => {
    const result = await db_1.default.query("DELETE FROM products WHERE id = $1", [id]);
    return result.rowCount === 1;
};
exports.deleteProduct = deleteProduct;
