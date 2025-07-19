import express from "express";
import {
  getAllFactures,
  getFactureById,
  createFacture,
  updateFacture,
  deleteFacture,
} from "../controllers/facture-controllers.js";
import { verifyTokenValidity } from "../middlewares/auth.js";

const router = express.Router();

router.get("/api/factures", getAllFactures);
router.get("/api/factures/:id", getFactureById);
router.post("/api/factures", verifyTokenValidity, createFacture);
router.put("/api/factures/:id", verifyTokenValidity, updateFacture);
router.delete("/api/factures/:id", verifyTokenValidity, deleteFacture);

export default router;
