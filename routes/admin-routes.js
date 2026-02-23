import express from "express";
import { verifyTokenValidity } from "../middlewares/auth.js";
import { isAdmin } from "../middlewares/verifyAdminStatus.js";
import {
  getOneAdmin,
  getAllAdmins,
  addAdmin,
  deleteAdmin,
} from "../controllers/admin-controllers.js";

const routerAdmin = express.Router();

routerAdmin.get("/api/admins/", verifyTokenValidity, isAdmin, getAllAdmins);
routerAdmin.get("/api/admins/:id", verifyTokenValidity, isAdmin, getOneAdmin);
routerAdmin.post("/api/admins/", verifyTokenValidity, isAdmin, addAdmin);
routerAdmin.delete("/api/admins/:id", verifyTokenValidity, isAdmin, deleteAdmin);

export default routerAdmin;
