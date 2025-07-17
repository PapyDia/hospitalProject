import express from "express";
import { createToken } from "../middlewares/auth.js";

const router = express.Router();

router.post("/api/auth", createToken);

export default router;
