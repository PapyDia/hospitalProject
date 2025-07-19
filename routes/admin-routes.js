import express from "express";
import {
  getOneAdmin,
  getAllAdmins,
  addAdmin,
  deleteAdmin,
} from "../controllers/admin-controllers.js";
import { verifyTokenValidity } from "../middlewares/auth.js";



const routerAdmin = express.Router();

routerAdmin.get("/api/admins/", getAllAdmins);
routerAdmin.get("/api/admins/:id", getOneAdmin);
routerAdmin.post("/api/admins/", verifyTokenValidity, addAdmin);
routerAdmin.delete("/api/admins/:id", verifyTokenValidity, deleteAdmin);

export default routerAdmin;