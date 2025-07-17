import express from 'express';
import { getOnePatient, getAllPatients, addPatient, modifyPatient, deletePatient } from '../controllers/patient-controller.js';

const router = express.Router();


router.get("/api/patients/", getAllPatients);
router.get("/api/patients/:id", getOnePatient);
router.post("/api/patients/", addPatient);
router.put("/api/patients/:id", modifyPatient);
router.delete("/api/patients/:id", deletePatient);


export default router; 

