const express = require("express");

const authRoutes = require("./auth.routes");
const hospitalRoutes = require("./hospital.routes");
const doctorRoutes = require("./doctor.routes");
const patientRoutes = require("./patient.routes");
const appointmentRoutes = require("./appointment.routes");
const prescriptionRoutes = require("./prescription.routes");
const labTestRoutes = require("./labTest.routes");
const billingRoutes = require("./billing.routes");
const analyticsRoutes = require("./analytics.routes");
const notificationRoutes = require("./notification.routes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/hospitals", hospitalRoutes);
router.use("/doctors", doctorRoutes);
router.use("/patients", patientRoutes);
router.use("/appointments", appointmentRoutes);
router.use("/prescriptions", prescriptionRoutes);
router.use("/lab-tests", labTestRoutes);
router.use("/billing", billingRoutes);
router.use("/analytics", analyticsRoutes);
router.use("/notifications", notificationRoutes);

module.exports = router;

