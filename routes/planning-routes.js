import express from "express";
import { verifyTokenValidity } from "../middlewares/auth.js";
import {
  getAllPlannings,
  getOnePlanning,
  addPlanning,
  modifyPlanning,
  deletePlanning,
} from "../controllers/planning-controllers.js";

const router = express.Router();

router.get("/api/plannings/", verifyTokenValidity, getAllPlannings);
router.get("/api/plannings/:id", verifyTokenValidity, getOnePlanning);
router.post("/api/plannings/", verifyTokenValidity, addPlanning);
router.put("/api/plannings/:id", verifyTokenValidity, modifyPlanning);
router.delete("/api/plannings/:id", verifyTokenValidity, deletePlanning);

export default router;
