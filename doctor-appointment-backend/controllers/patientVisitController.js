import mongoose from "mongoose";
import PatientVisit from "../models/patientVisitModel.js";
import Register from "../models/regestreModel.js";
import Hospital from "../models/hospitalModel.js";

export const addPatientVisit = async (req, res) => {
  try {
    const { patientId, hospitalId, diseaseName, description, treatment } =
      req.body;

    if (
      !patientId ||
      !hospitalId ||
      !diseaseName ||
      !description ||
      !treatment
    ) {
      return res.status(400).json({
        message: "Please provide all required fields",
        status: false,
        data: [],
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(patientId) ||
      !mongoose.Types.ObjectId.isValid(hospitalId)
    ) {
      return res.status(400).json({
        message: "Invalid MongoDB ID",
        status: false,
        data: [],
      });
    }

    const patient = await Register.findById(patientId);

    if (!patient || String(patient.role).toLowerCase() !== "patient") {
      return res.status(404).json({
        message: "Patient not found",
        status: false,
        data: [],
      });
    }

    const hospital = await Hospital.findById(hospitalId);

    if (!hospital) {
      return res.status(404).json({
        message: "Hospital not found",
        status: false,
        data: [],
      });
    }

    const visit = await PatientVisit.create({
      patientId,
      hospitalId,
      diseaseName,
      description,
      treatment,
    });

    return res.status(200).json({
      message: "Patient visit added successfully",
      status: true,
      data: [visit],
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
      status: false,
      data: [],
    });
  }
};

export const getAllPatientVisits = async (req, res) => {
  try {
    const visits = await PatientVisit.find()
      .populate("patientId", "name email role")
      .populate("hospitalId", "hospitalName location")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Patient visits fetched successfully",
      status: true,
      data: visits || [],
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
      status: false,
      data: [],
    });
  }
};

export const getPatientVisitHistory = async (req, res) => {
  try {
    const { patientId } = req.body;

    if (!patientId) {
      return res.status(400).json({
        message: "Please provide patientId",
        status: false,
        data: [],
      });
    }

    if (!mongoose.Types.ObjectId.isValid(patientId)) {
      return res.status(400).json({
        message: "Invalid patient ID",
        status: false,
        data: [],
      });
    }

    const patient = await Register.findById(patientId);

    if (!patient || String(patient.role).toLowerCase() !== "patient") {
      return res.status(404).json({
        message: "Patient not found",
        status: false,
        data: [],
      });
    }

    const visits = await PatientVisit.find({ patientId })
      .populate("patientId", "name email role")
      .populate("hospitalId", "hospitalName location")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Patient visit history fetched successfully",
      status: true,
      totalVisits: visits.length,
      data: visits || [],
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
      status: false,
      data: [],
    });
  }
};
