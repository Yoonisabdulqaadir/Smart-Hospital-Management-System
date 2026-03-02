const express = require("express");
const { z } = require("zod");
const { protect, allowRoles } = require("../middleware/auth");
const { asyncHandler } = require("../utils/asyncHandler");
const { createHospital, listHospitals } = require("../controllers/hospital.controller");

const router = express.Router();

router.get(
  "/",
  protect,
  allowRoles("super_admin"),
  asyncHandler(async (req, res) => listHospitals(req, res))
);
router.post(
  "/",
  protect,
  allowRoles("super_admin"),
  asyncHandler(async (req, res) => createHospital(req, res))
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

