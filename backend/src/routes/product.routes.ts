import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
} from "../controllers/product.controller";

import { authenticate } from "../middleware/auth.middleware";

const router = express.Router();

router.post("/", authenticate, createProduct);

router.get("/", authenticate, getAllProducts);

router.get("/:id", authenticate, getProductById);

router.put("/:id", authenticate, updateProduct);

export default router;