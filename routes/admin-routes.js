import express from "express";
import {
  getOneAdmin,
  getAllAdmins,
  addAdmin,
  deleteAdmin,
} from "../controllers/admin-controllers.js";


const routerAdmin = express.Router();

routerAdmin.get("/api/admins/", getAllAdmins);
routerAdmin.get("/api/admins/:id", getOneAdmin);
routerAdmin.post("/api/admins/", addAdmin);
routerAdmin.delete("/api/admins/:id", deleteAdmin);

export default routerAdmin;