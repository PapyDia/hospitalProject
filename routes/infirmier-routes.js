import express from "express";
import {
  getAllInfirmiers,
  getOneInfirmier,
  addInfirmier,
  modifyInfirmier,
  deleteInfirmier,
} from "../controllers/infirmier-controllers.js";

const router = express.Router();

router.get("/api/infirmiers/", getAllInfirmiers);
router.get("/api/infirmiers/:id", getOneInfirmier);
router.post("/api/infirmiers/", addInfirmier);
router.put("/api/infirmiers/:id", modifyInfirmier);
router.delete("/api/infirmiers/:id", deleteInfirmier);

export default router;
