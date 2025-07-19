import express from "express";
import {
  getAllPlannings,
  getOnePlanning,
  addPlanning,
  modifyPlanning,
  deletePlanning,
} from "../controllers/planning-controllers.js";
import { verifyTokenValidity } from "../middlewares/auth.js";

const router = express.Router();

router.get("/api/plannings/", getAllPlannings);
router.get("/api/plannings/:id", getOnePlanning);
router.post("/api/plannings/", verifyTokenValidity, addPlanning);
router.put("/api/plannings/:id", verifyTokenValidity, modifyPlanning);
router.delete("/api/plannings/:id", verifyTokenValidity, deletePlanning);

export default router;
