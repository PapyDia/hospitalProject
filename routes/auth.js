import express from "express";
import loggedIn from "../middlewares/login.js";
import { createToken } from "../middlewares/auth.js";

const router = express.Router();

router.post("/api/login", loggedIn, createToken);

export default router;
