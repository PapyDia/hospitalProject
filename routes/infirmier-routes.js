import express from "express";
import {
  getAllInfirmiers,
  getOneInfirmier,
  addInfirmier,
  modifyInfirmier,
  deleteInfirmier,
} from "../controllers/infirmier-controllers.js";
import { verifyTokenValidity } from "../middlewares/auth.js";

const router = express.Router();

router.get("/api/infirmiers/", getAllInfirmiers);
router.get("/api/infirmiers/:id", getOneInfirmier);
router.post("/api/infirmiers/", verifyTokenValidity, addInfirmier);
router.put("/api/infirmiers/:id", verifyTokenValidity, modifyInfirmier);
router.delete("/api/infirmiers/:id", verifyTokenValidity, deleteInfirmier);

export default router;
