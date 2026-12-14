import Hospital from "../models/hospitalModel.js";
import Register from "../models/regestreModel.js";
import mongoose from "mongoose";

const checkDoctor = async (userId) => {
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return null;
  }

  const user = await Register.findById(userId);

  if (!user || user.role !== "doctor") {
    return null;
  }

  return user;
};

export const addHospital = async (req, res) => {
  try {
    const { hospitalName, location, userId } = req.body;

    if (!hospitalName || !location || !userId) {
      return res.status(400).json({
        message: "Hospital name, location and userId are required",
        status: false,
      });
    }

    const user = await checkDoctor(userId);

    if (!user) {
      return res.status(403).json({
        message: "Only doctors can create hospitals",
        status: false,
      });
    }

    const hospital = new Hospital({
      hospitalName,
      location,
      userId: user._id,
    });

    await hospital.save();

    return res.status(200).json({
      message: "Hospital added successfully",
      status: true,
      data: hospital,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
      status: false,
    });
  }
};

export const getHospitals = async (req, res) => {
  try {
    const hospitals = await Hospital.find().populate(
      "userId",
      "name email role",
    );

    return res.status(200).json({
      message: "Hospital list fetched successfully",
      status: true,
      data: hospitals,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
      status: false,
    });
  }
};

// 3. UPDATE HOSPITAL - OWNER DOCTOR ONLY
export const updateHospital = async (req, res) => {
  try {
    const { id } = req.params;
    const { hospitalName, location, status, userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        message: "userId is required",
        status: false,
      });
    }

    const user = await checkDoctor(userId);

    if (!user) {
      return res.status(403).json({
        message: "Only doctors can update hospitals",
        status: false,
      });
    }

    const hospital = await Hospital.findOne({
      _id: id,
      userId: user._id,
    });

    if (!hospital) {
      return res.status(400).json({
        message: "Hospital not found or access denied",
        status: false,
      });
    }

    if (hospitalName !== undefined) {
      hospital.hospitalName = hospitalName;
    }

    if (location !== undefined) {
      hospital.location = location;
    }

    if (status !== undefined) {
      hospital.status = status;
    }

    await hospital.save();

    return res.status(200).json({
      message: "Hospital updated successfully",
      status: true,
      data: hospital,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
      status: false,
    });
  }
};

export const deleteHospital = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        message: "userId is required",
        status: false,
      });
    }

    const user = await checkDoctor(userId);

    if (!user) {
      return res.status(403).json({
        message: "Only doctors can delete hospitals",
        status: false,
      });
    }

    const hospital = await Hospital.findOneAndDelete({
      _id: id,
      userId: user._id,
    });

    if (!hospital) {
      return res.status(400).json({
        message: "Hospital not found or access denied",
        status: false,
      });
    }

    return res.status(200).json({
      message: "Hospital deleted successfully",
      status: true,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
      status: false,
    });
  }
};
