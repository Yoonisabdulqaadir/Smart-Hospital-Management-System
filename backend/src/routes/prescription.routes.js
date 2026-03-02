const express = require("express");
const { z } = require("zod");
const { protect, allowRoles } = require("../middleware/auth");
const { asyncHandler } = require("../utils/asyncHandler");
const {
  createPrescription,
  listPrescriptions,
  generatePdf
} = require("../controllers/prescription.controller");

const router = express.Router();

router.get(
  "/",
  protect,
  allowRoles("super_admin", "hospital_admin", "doctor", "nurse", "patient"),
  asyncHandler(async (req, res) => listPrescriptions(req, res))
);
router.post(
  "/",
  protect,
  allowRoles("super_admin", "hospital_admin", "doctor"),
  asyncHandler(async (req, res) => createPrescription(req, res))
);
router.post(
  "/:id/generate-pdf",
  protect,
  allowRoles("super_admin", "hospital_admin", "doctor"),
  asyncHandler(async (req, res) => generatePdf(req, res))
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

