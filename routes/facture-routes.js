import express from "express";
import { verifyTokenValidity } from "../middlewares/auth.js";
import {
  getAllFactures,
  getFactureById,
  createFacture,
  updateFacture,
  deleteFacture,
} from "../controllers/facture-controllers.js";

const router = express.Router();

router.get("/api/factures", verifyTokenValidity, getAllFactures);
router.get("/api/factures/:id", verifyTokenValidity, getFactureById);
router.post("/api/factures", verifyTokenValidity, createFacture);
router.put("/api/factures/:id", verifyTokenValidity, updateFacture);
router.delete("/api/factures/:id", verifyTokenValidity, deleteFacture);

export default router;
