const express = require("express");
const { z } = require("zod");
const { protect, allowRoles } = require("../middleware/auth");
const { asyncHandler } = require("../utils/asyncHandler");
const {
  createInvoice,
  listInvoices,
  recordPayment
} = require("../controllers/billing.controller");

const router = express.Router();

router.get(
  "/invoices",
  protect,
  allowRoles("super_admin", "hospital_admin", "billing_officer"),
  asyncHandler(async (req, res) => listInvoices(req, res))
);
router.post(
  "/invoices",
  protect,
  allowRoles("super_admin", "hospital_admin", "billing_officer"),
  asyncHandler(async (req, res) => createInvoice(req, res))
);
router.patch(
  "/invoices/:id/payment",
  protect,
  allowRoles("super_admin", "hospital_admin", "billing_officer"),
  asyncHandler(async (req, res) => recordPayment(req, res))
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

