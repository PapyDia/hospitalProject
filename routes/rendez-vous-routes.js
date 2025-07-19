import express from "express";
import {
  getAllRendezVous,
  getOneRendezVous,
  addRendezVous,
  modifyRendezVous,
  deleteRendezVous,
} from "../controllers/rendez-vous-controllers.js";
import { verifyTokenValidity } from "../middlewares/auth.js";

const router = express.Router();

router.get("/api/rendez-vous/", getAllRendezVous);
router.get("/api/rendez-vous/:id", getOneRendezVous);
router.post("/api/rendez-vous/", verifyTokenValidity, addRendezVous);
router.put("/api/rendez-vous/:id", verifyTokenValidity, modifyRendezVous);
router.delete("/api/rendez-vous/:id", verifyTokenValidity, deleteRendezVous);

export default router;
