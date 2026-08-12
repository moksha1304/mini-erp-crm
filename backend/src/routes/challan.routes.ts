import express from "express";

import { authenticate } from "../middleware/auth.middleware";

import {
  createChallan,
  getAllChallans,
  getChallanById,
} from "../controllers/challan.controller";

const router = express.Router();

// Create Challan
router.post("/", authenticate, createChallan);

// Get All Challans
router.get("/", authenticate, getAllChallans);

// Get Challan By ID
router.get("/:id", authenticate, getChallanById);

export default router;