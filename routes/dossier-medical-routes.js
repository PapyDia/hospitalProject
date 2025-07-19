import express from "express";
import {
  getAllDossiersMedical,
  getOneDossierMedical,
  createDossierMedical,
  updateDossierMedical,
  deleteDossierMedical,
} from "../controllers/dossier-medical-controllers.js";
import { verifyTokenValidity } from "../middlewares/auth.js";

const router = express.Router();

router.get("/api/dossiers-medical", getAllDossiersMedical);
router.get("/api/dossiers-medical/:numeroDossier", getOneDossierMedical);
router.post("/api/dossiers-medical", verifyTokenValidity, createDossierMedical);
router.put(
  "/api/dossiers-medical/:id",
  verifyTokenValidity,
  updateDossierMedical
);
router.delete(
  "/api/dossiers-medical/:id",
  verifyTokenValidity,
  deleteDossierMedical
);

export default router;
