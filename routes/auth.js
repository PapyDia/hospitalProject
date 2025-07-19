import express from "express";
import { createToken, verifyTokenValidity } from "../middlewares/auth.js";
import { getAllMedecins } from "../controllers/medecin-controllers.js";

const router = express.Router();

router.post("/api/login", verifyTokenValidity, createToken, getAllMedecins);

export default router;
