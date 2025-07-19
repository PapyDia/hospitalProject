import express from "express";
import {
  getAllChambres,
  getOneChambre,
  addChambre,
  deleteChambre,
} from "../controllers/chambre-controllers.js";
import { verifyTokenValidity } from "../middlewares/auth.js";

const router = express.Router();

router.get("/api/chambres/", getAllChambres);
router.get("/api/chambres/:id", getOneChambre);
router.post("/api/chambres/", verifyTokenValidity, addChambre);
router.delete("/api/chambres/:id", verifyTokenValidity, deleteChambre);

export default router;
