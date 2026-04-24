import { Router } from "express";
import {
  addProduct,
  editProduct,
  getProduct,
  listProducts,
  removeProduct
} from "../controllers/productController";

const router = Router();

router.get("/", listProducts); //list all products
router.get("/:id", getProduct); //get a single product by id
router.post("/", addProduct); //create a new product with body { name: string, price: number }
router.put("/:id", editProduct); //update an existing product by id with body { name: string, price: number }
router.delete("/:id", removeProduct); //delete a product by id

export default router;
