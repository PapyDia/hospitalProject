import express from "express";
import { getAllDossiersMedical, getOneDossierMedical, createDossierMedical, updateDossierMedical, deleteDossierMedical } from "../controllers/dossier-medical-controllers.js";

const router = express.Router();

router.get("/api/dossiers-medical", getAllDossiersMedical);
router.get("/api/dossiers-medical/:numeroDossier", getOneDossierMedical);
router.post("/api/dossiers-medical", createDossierMedical);
router.put("/api/dossiers-medical/:id", updateDossierMedical);
router.delete("/api/dossiers-medical/:id", deleteDossierMedical);

export default router;