import express from "express";
import {
  getOnePatient,
  getAllPatients,
  addPatient,
  modifyPatient,
  deletePatient,
} from "../controllers/patient-controller.js";
import { verifyTokenValidity } from "../middlewares/auth.js";

const router = express.Router();

router.get("/api/patients/", getAllPatients);
router.get("/api/patients/:id", getOnePatient);
router.post("/api/patients/", verifyTokenValidity, addPatient);
router.put("/api/patients/:id", verifyTokenValidity, modifyPatient);
router.delete("/api/patients/:id", verifyTokenValidity, deletePatient);

export default router;
