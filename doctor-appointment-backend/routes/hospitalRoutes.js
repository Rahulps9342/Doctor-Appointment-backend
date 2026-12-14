
import express from "express";

import {
  addHospital,
  getHospitals,
  updateHospital,
  deleteHospital
} from "../controllers/hospitalController.js";

const router = express.Router();

// ADD HOSPITAL
router.post("/add", addHospital);

// GET ALL HOSPITALS
router.get("/get", getHospitals);

// UPDATE HOSPITAL
router.put("/update/:id", updateHospital);

// DELETE HOSPITAL
router.delete("/delete/:id", deleteHospital);

export default router;
