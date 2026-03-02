const express = require("express");
const { z } = require("zod");

const { asyncHandler } = require("../utils/asyncHandler");
const { protect } = require("../middleware/auth");
const { register, login, me } = require("../controllers/auth.controller");

const router = express.Router();

router.post(
  "/register",
  asyncHandler(async (req, res) => register(req, res))
);
router.post(
  "/login",
  asyncHandler(async (req, res) => login(req, res))
);
router.get(
  "/me",
  protect,
  asyncHandler(async (req, res) => me(req, res))
);

router.post(
  "/logout",
  asyncHandler(async (_req, res) => {
    res.clearCookie("token");
    res.status(200).json({ success: true, message: "Logged out" });
  })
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

