import express from "express";

import {
  getAllMedecins,
  getOneMedecin,
  addMedecin,
  updateMedecin,
  deleteMedecin,
} from "../controllers/medecin-controllers.js";

const router = express.Router();

router.get("/api/medecins/", getAllMedecins);
router.get("/api/medecins/:id", getOneMedecin);
router.post("/api/medecins/", addMedecin);
router.put("/api/medecins/:id", updateMedecin);
router.delete("/api/medecins/:id", deleteMedecin);

export default router; 
