import express from "express";
import {
  getOneAdmin,
  getAllAdmins,
  addAdmin,
  deleteAdmin,
} from "../controllers/admin-controllers.js";


const router = express.Router();

router.get("/api/admins/", getAllAdmins);
router.get("/api/admins/:id", getOneAdmin);
router.post("/api/admins/", addAdmin);
router.delete("/api/admins/:id", deleteAdmin);

export default router;