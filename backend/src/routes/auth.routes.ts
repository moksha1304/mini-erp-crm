import express from "express";
import { register, login } from "../controllers/auth.controller";
import { authenticate } from "../middleware/auth.middleware";
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/", authenticate, (req, res) => {
  res.json({
    message: "Protected Route Access Granted",
  });
});

export default router;