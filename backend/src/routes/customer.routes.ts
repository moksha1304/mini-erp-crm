import express from "express";
import {
  createCustomer,
  getAllCustomers,
  getCustomerById,
  updateCustomer,
} from "../controllers/customer.controller";

import { authenticate } from "../middleware/auth.middleware";

const router = express.Router();

router.post("/", authenticate, createCustomer);

router.get("/", authenticate, getAllCustomers);

router.get("/:id", authenticate, getCustomerById);

router.put("/:id", authenticate, updateCustomer);

export default router;