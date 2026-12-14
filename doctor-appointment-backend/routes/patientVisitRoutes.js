import express from "express";

import {
  addPatientVisit,
  getAllPatientVisits,
  getPatientVisitHistory
} from "../controllers/patientVisitController.js";

const router = express.Router();

router.post("/add", addPatientVisit);
router.get("/get", getAllPatientVisits);
router.post("/history", getPatientVisitHistory);

export default router;