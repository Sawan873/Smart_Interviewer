import express from "express";
import { getCurrentUser } from "../controllers/user.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { updateProfile } from "../controllers/user.controller.js";

const router = express.Router();

router.get("/profile", authMiddleware, getCurrentUser);

router.put("/UpdateProfile", authMiddleware, updateProfile);
export default router;