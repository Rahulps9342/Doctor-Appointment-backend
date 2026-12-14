
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import regestreRoutes from "./routes/regestreRoutes.js";
import hospitalRoutes from "./routes/hospitalRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import patientVisitRoutes from "./routes/patientVisitRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// API Routes
app.use("/api/auth", regestreRoutes);
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/patient-visits", patientVisitRoutes);

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Doctor Appointment Backend is Running",
    status: true,
    data: []
  });
});

// Server
const PORT = process.env.PORT || 6555;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
