import Regestre from "../models/regestreModel.js";
import bcrypt from "bcryptjs";

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    if (!["doctor", "patient"].includes(role)) {
      return res.status(400).json({
        message: "Role must be doctor or patient",
      });
    }

    const existingUser = await Regestre.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new Regestre({
      name,
      email,
      password: hashedPassword,
      role,
    });

    await newUser.save();

    return res.status(200).json({
      message: "Registration successful",
      data: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    return res.status(400).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};
