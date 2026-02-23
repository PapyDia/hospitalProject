import express from "express";
import { verifyTokenValidity } from "../middlewares/auth.js";
import { isAdmin } from "../middlewares/verifyAdminStatus.js";
import {
  getAllMedecins,
  getOneMedecin,
  addMedecin,
  updateMedecin,
  deleteMedecin,
} from "../controllers/medecin-controllers.js";

const router = express.Router();

router.get("/api/medecins/", verifyTokenValidity, isAdmin, getAllMedecins);
router.get("/api/medecins/:id", verifyTokenValidity, isAdmin, getOneMedecin);
router.post("/api/medecins/", verifyTokenValidity, isAdmin, addMedecin);
router.put("/api/medecins/:id", verifyTokenValidity, isAdmin, updateMedecin);
router.delete("/api/medecins/:id", verifyTokenValidity, isAdmin, deleteMedecin);

export default router;
