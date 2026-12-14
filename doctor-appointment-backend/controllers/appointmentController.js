import mongoose from "mongoose";
import Appointment from "../models/appointmentModel.js";
import Register from "../models/regestreModel.js";
import Hospital from "../models/hospitalModel.js";

export const bookDoctor = async (req, res) => {
  try {
    const { userId, doctorId, hospitalId } = req.body;

    if (!userId || !doctorId || !hospitalId) {
      return res.status(400).json({
        message: "Please provide userId, doctorId and hospitalId",
        status: false,
        data: [],
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(doctorId) ||
      !mongoose.Types.ObjectId.isValid(hospitalId)
    ) {
      return res.status(400).json({
        message: "Invalid MongoDB ID",
        status: false,
        data: [],
      });
    }

    const patient = await Register.findById(userId);

    if (!patient || String(patient.role).toLowerCase() !== "patient") {
      return res.status(400).json({
        message: "Patient not found",
        status: false,
        data: [],
      });
    }

    const doctor = await Register.findById(doctorId);

    if (!doctor || String(doctor.role).toLowerCase() !== "doctor") {
      return res.status(400).json({
        message: "Doctor not found",
        status: false,
        data: [],
      });
    }

    const hospital = await Hospital.findById(hospitalId);

    if (!hospital) {
      return res.status(400).json({
        message: "Hospital not found",
        status: false,
        data: [],
      });
    }

    const existingAppointment = await Appointment.findOne({
      doctorId: doctor._id,
      hospitalId: hospital._id,
      status: "booked",
    });

    if (existingAppointment) {
      return res.status(409).json({
        message: "This doctor is already booked at this hospital",
        status: false,
        data: [],
      });
    }

    const appointment = await Appointment.create({
      userId: patient._id,
      doctorId: doctor._id,
      hospitalId: hospital._id,
      status: "booked",
    });

    return res.status(200).json({
      message: "Doctor appointment booked successfully",
      status: true,
      data: [appointment],
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
      status: false,
      data: [],
    });
  }
};

export const cancelAppointment = async (req, res) => {
  try {
    const { appointmentId, userId } = req.body;

    if (!appointmentId || !userId) {
      return res.status(400).json({
        message: "Please provide appointmentId and userId",
        status: false,
        data: [],
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(appointmentId) ||
      !mongoose.Types.ObjectId.isValid(userId)
    ) {
      return res.status(400).json({
        message: "Invalid MongoDB ID",
        status: false,
        data: [],
      });
    }

    const appointment = await Appointment.findOne({
      _id: appointmentId,
      userId: userId,
    });

    if (!appointment) {
      return res.status(400).json({
        message: "Appointment not found for this patient",
        status: false,
        data: [],
      });
    }

    if (appointment.status === "cancelled") {
      return res.status(400).json({
        message: "Appointment is already cancelled",
        status: false,
        data: [appointment],
      });
    }

    if (appointment.status === "completed") {
      return res.status(400).json({
        message: "Completed appointment cannot be cancelled",
        status: false,
        data: [appointment],
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    return res.status(200).json({
      message: "Appointment cancelled successfully",
      status: true,
      data: [appointment],
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
      status: false,
      data: [],
    });
  }
};

export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("userId", "name email role")
      .populate("doctorId", "name email role")
      .populate("hospitalId", "hospitalName location");

    return res.status(200).json({
      message: "Appointments fetched successfully",
      status: true,
      data: appointments || [],
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
      status: false,
      data: [],
    });
  }
};

export const deleteAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.body;

    if (!appointmentId) {
      return res.status(400).json({
        message: "Please provide appointmentId",
        status: false,
        data: [],
      });
    }

    if (!mongoose.Types.ObjectId.isValid(appointmentId)) {
      return res.status(400).json({
        message: "Invalid appointment ID",
        status: false,
        data: [],
      });
    }

    const appointment = await Appointment.findByIdAndDelete(appointmentId);

    if (!appointment) {
      return res.status(400).json({
        message: "Appointment not found",
        status: false,
        data: [],
      });
    }

    return res.status(200).json({
      message: "Appointment deleted successfully",
      status: true,
      data: [appointment],
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
      status: false,
      data: [],
    });
  }
};
