import mongoose from "mongoose";

const patientVisitSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Regestre",
      required: true,
    },

    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true,
    },

    diseaseName: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    treatment: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const PatientVisit = mongoose.model("PatientVisit", patientVisitSchema);

export default PatientVisit;