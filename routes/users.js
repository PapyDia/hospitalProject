import express from "express";
import { getAllUsers, createUser, deleteUser } from "../controllers/users.js";

const router = express.Router();


router.get("/api/users", getAllUsers);
router.post("/api/users", createUser);

export default router;
