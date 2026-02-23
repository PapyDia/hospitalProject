import express from "express";
import { verifyTokenValidity } from "../middlewares/auth.js";
import { isAdmin } from "../middlewares/verifyAdminStatus.js";
import {
  getAllInfirmiers,
  getOneInfirmier,
  addInfirmier,
  modifyInfirmier,
  deleteInfirmier,
} from "../controllers/infirmier-controllers.js";

const router = express.Router();

router.get("/api/infirmiers/", verifyTokenValidity, isAdmin, getAllInfirmiers);
router.get("/api/infirmiers/:id", verifyTokenValidity, isAdmin, getOneInfirmier);
router.post("/api/infirmiers/", verifyTokenValidity, isAdmin, addInfirmier);
router.put("/api/infirmiers/:id", verifyTokenValidity, isAdmin, modifyInfirmier);
router.delete("/api/infirmiers/:id", verifyTokenValidity, isAdmin, deleteInfirmier);

export default router;
