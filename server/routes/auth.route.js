import express from "express";

import {
    GoogleAuth,
    Logout
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/google", GoogleAuth);

router.post("/logout", Logout);

export default router;