import express from "express";

import {
  getAllMedecins,
  getOneMedecin,
  addMedecin,
  updateMedecin,
  deleteMedecin,
} from "../controllers/medecin-controllers.js";
import { verifyTokenValidity } from "../middlewares/auth.js";

const router = express.Router();

router.get("/api/medecins/", getAllMedecins);
router.get("/api/medecins/:id", getOneMedecin);
router.post("/api/medecins/", verifyTokenValidity, addMedecin);
router.put("/api/medecins/:id", verifyTokenValidity, updateMedecin);
router.delete("/api/medecins/:id", verifyTokenValidity, deleteMedecin);

export default router;
