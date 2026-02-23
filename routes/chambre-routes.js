import express from "express";
import { verifyTokenValidity } from "../middlewares/auth.js";
import {
  getAllChambres,
  getOneChambre,
  addChambre,
  deleteChambre,
} from "../controllers/chambre-controllers.js";

const router = express.Router();

router.get("/api/chambres/", verifyTokenValidity, getAllChambres);
router.get("/api/chambres/:id", verifyTokenValidity, getOneChambre);
router.post("/api/chambres/", verifyTokenValidity, addChambre);
router.delete("/api/chambres/:id", verifyTokenValidity, deleteChambre);

export default router;
