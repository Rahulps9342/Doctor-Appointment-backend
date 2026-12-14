import mongoose from "mongoose";

const regestreSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["doctor", "patient"],
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Regestre = mongoose.model("Regestre", regestreSchema);

export default Regestre;
