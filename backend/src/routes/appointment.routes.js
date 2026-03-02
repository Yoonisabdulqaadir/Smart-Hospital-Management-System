const express = require("express");
const { z } = require("zod");
const { protect, allowRoles } = require("../middleware/auth");
const { asyncHandler } = require("../utils/asyncHandler");
const {
  createAppointment,
  listAppointments,
  updateAppointmentStatus
} = require("../controllers/appointment.controller");

const router = express.Router();

router.get(
  "/",
  protect,
  allowRoles(
    "super_admin",
    "hospital_admin",
    "doctor",
    "nurse",
    "receptionist",
    "patient"
  ),
  asyncHandler(async (req, res) => listAppointments(req, res))
);
router.post(
  "/",
  protect,
  allowRoles("super_admin", "hospital_admin", "receptionist"),
  asyncHandler(async (req, res) => createAppointment(req, res))
);
router.patch(
  "/:id/status",
  protect,
  allowRoles("super_admin", "hospital_admin", "doctor", "receptionist"),
  asyncHandler(async (req, res) => updateAppointmentStatus(req, res))
);

router.use((error, _req, _res, next) => {
  if (error instanceof z.ZodError) {
    error.statusCode = 400;
    error.message = "Invalid request payload";
    error.issues = error.issues;
  }
  next(error);
});

module.exports = router;
