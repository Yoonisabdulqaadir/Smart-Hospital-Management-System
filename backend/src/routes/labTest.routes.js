const express = require("express");
const { z } = require("zod");
const { protect, allowRoles } = require("../middleware/auth");
const { asyncHandler } = require("../utils/asyncHandler");
const {
  createLabTest,
  updateLabResult,
  listLabTests
} = require("../controllers/labTest.controller");

const router = express.Router();

router.get(
  "/",
  protect,
  allowRoles("super_admin", "hospital_admin", "doctor", "lab_tech"),
  asyncHandler(async (req, res) => listLabTests(req, res))
);
router.post(
  "/",
  protect,
  allowRoles("super_admin", "hospital_admin", "doctor"),
  asyncHandler(async (req, res) => createLabTest(req, res))
);
router.patch(
  "/:id",
  protect,
  allowRoles("super_admin", "hospital_admin", "lab_tech"),
  asyncHandler(async (req, res) => updateLabResult(req, res))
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

