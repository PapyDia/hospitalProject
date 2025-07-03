import express from "express";
import { getAllFactures, getFactureById, createFacture, updateFacture, deleteFacture } from "../controllers/facture-controllers.js";

const router = express.Router();

router.get("/api/factures", getAllFactures);
router.get("/api/factures/:id", getFactureById);
router.post("/api/factures", createFacture);
router.put("/api/factures/:id", updateFacture);
router.delete("/api/factures/:id", deleteFacture);

export default router;