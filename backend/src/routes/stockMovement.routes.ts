import express from "express";
import { authenticate } from "../middleware/auth.middleware";

import {
  createStockMovement,
  getAllStockMovements,
} from "../controllers/stockMovement.controller";

const router = express.Router();

router.post(
  "/",
  authenticate,
  createStockMovement
);

router.get(
  "/",
  authenticate,
  getAllStockMovements
);

export default router;