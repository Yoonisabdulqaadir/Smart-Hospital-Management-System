const { z } = require("zod");
const Invoice = require("../models/Invoice");
const { resolveHospitalId } = require("../utils/hospitalScope");
const { created, ok } = require("../utils/response");

const invoiceSchema = z.object({
  hospital: z.string().optional(),
  patient: z.string(),
  appointment: z.string().optional(),
  items: z
    .array(
      z.object({
        description: z.string().min(2),
        amount: z.number().nonnegative()
      })
    )
    .min(1),
  tax: z.number().nonnegative().optional(),
  paymentMethod: z
    .enum(["cash", "evc_plus", "edahab", "zaad", "card", "bank_transfer", "insurance", "other"])
    .optional()
});

const paymentSchema = z.object({
  status: z.enum(["paid", "partially_paid"]),
  paymentMethod: z
    .enum(["cash", "evc_plus", "edahab", "zaad", "card", "bank_transfer", "insurance", "other"])
    .optional()
});

const createInvoice = async (req, res) => {
  const payload = invoiceSchema.parse(req.body);
  const hospitalId = resolveHospitalId(req, payload.hospital);

  if (!hospitalId) {
    const error = new Error("Hospital is required");
    error.statusCode = 400;
    throw error;
  }

  const subtotal = payload.items.reduce((sum, item) => sum + item.amount, 0);
  const tax = payload.tax || 0;
  const total = subtotal + tax;

  const invoice = await Invoice.create({
    hospital: hospitalId,
    patient: payload.patient,
    appointment: payload.appointment || null,
    items: payload.items,
    subtotal,
    tax,
    total,
    paymentMethod: payload.paymentMethod || "cash"
  });

  return created(res, invoice, "Invoice created");
};

const listInvoices = async (req, res) => {
  const hospitalId = resolveHospitalId(req, req.query.hospital || null);
  const query = hospitalId ? { hospital: hospitalId } : {};

  if (req.query.status) {
    query.status = req.query.status;
  }
  if (req.query.patient) {
    query.patient = req.query.patient;
  }

  const invoices = await Invoice.find(query)
    .populate("patient", "patientId firstName lastName")
    .sort({ createdAt: -1 });

  return ok(res, invoices);
};

const recordPayment = async (req, res) => {
  const payload = paymentSchema.parse(req.body);
  const invoice = await Invoice.findById(req.params.id);
  if (!invoice) {
    const error = new Error("Invoice not found");
    error.statusCode = 404;
    throw error;
  }

  if (
    req.user.role !== "super_admin" &&
    String(invoice.hospital) !== String(req.user.hospital)
  ) {
    const error = new Error("You do not have access to this invoice");
    error.statusCode = 403;
    throw error;
  }

  invoice.status = payload.status;
  if (payload.paymentMethod) {
    invoice.paymentMethod = payload.paymentMethod;
  }
  if (payload.status === "paid") {
    invoice.paidAt = new Date();
  }

  await invoice.save();
  return ok(res, invoice, "Payment recorded");
};

module.exports = { createInvoice, listInvoices, recordPayment };

