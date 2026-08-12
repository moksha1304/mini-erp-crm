import express from "express";
import { authenticate } from "../middleware/auth.middleware";

const router = express.Router();

router.get("/", authenticate, (req, res) => {
  res.json({
    message: "Protected Route Access Granted",
  });
});

export default router;