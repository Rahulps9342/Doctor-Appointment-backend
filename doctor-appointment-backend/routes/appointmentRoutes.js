import express from "express";

import {
  bookDoctor,
  cancelAppointment,
  getAppointments,
  deleteAppointment
} from "../controllers/appointmentController.js";

const router = express.Router();

router.post("/book", bookDoctor);
router.post("/cancel", cancelAppointment);
router.get("/get", getAppointments);
router.post("/delete", deleteAppointment);

export default router;