const express = require("express");
const { protect, allowRoles } = require("../middleware/auth");
const { asyncHandler } = require("../utils/asyncHandler");
const { getDashboardAnalytics } = require("../controllers/analytics.controller");

const router = express.Router();

router.get(
  "/dashboard",
  protect,
  allowRoles("super_admin", "hospital_admin", "doctor"),
  asyncHandler(async (req, res) => getDashboardAnalytics(req, res))
);

module.exports = router;

