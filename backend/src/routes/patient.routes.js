const express = require("express");
const { z } = require("zod");
const { protect, allowRoles } = require("../middleware/auth");
const { asyncHandler } = require("../utils/asyncHandler");
const {
  createPatient,
  listPatients,
  getPatient,
  updatePatient
} = require("../controllers/patient.controller");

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
    "billing_officer"
  ),
  asyncHandler(async (req, res) => listPatients(req, res))
);
router.post(
  "/",
  protect,
  allowRoles("super_admin", "hospital_admin", "receptionist"),
  asyncHandler(async (req, res) => createPatient(req, res))
);
router.get(
  "/:id",
  protect,
  allowRoles("super_admin", "hospital_admin", "doctor", "nurse", "receptionist"),
  asyncHandler(async (req, res) => getPatient(req, res))
);
router.patch(
  "/:id",
  protect,
  allowRoles("super_admin", "hospital_admin", "receptionist"),
  asyncHandler(async (req, res) => updatePatient(req, res))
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

