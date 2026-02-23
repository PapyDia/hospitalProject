import express from "express";
import { verifyTokenValidity } from "../middlewares/auth.js";
import {
  getOnePatient,
  getAllPatients,
  addPatient,
  modifyPatient,
  deletePatient,
} from "../controllers/patient-controller.js";

const router = express.Router();

router.get("/api/patients/", verifyTokenValidity, getAllPatients);
router.get("/api/patients/:id", verifyTokenValidity, getOnePatient);
router.post("/api/patients/", verifyTokenValidity, addPatient);
router.put("/api/patients/:id", verifyTokenValidity, modifyPatient);
router.delete("/api/patients/:id", verifyTokenValidity, deletePatient);

export default router;
