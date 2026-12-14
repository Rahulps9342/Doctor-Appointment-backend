
import express from "express";
import { register } from "../controllers/regestreController.js";

const router = express.Router();

router.post("/register", register);

export default router;
