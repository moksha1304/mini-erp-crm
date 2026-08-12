import express from "express";
import { authenticate } from "../middleware/auth.middleware";
import { getDashboardStats } from "../controllers/dashboard.controller";

const router = express.Router();

router.get(
  "/stats",
  authenticate,
  getDashboardStats
);

export default router;