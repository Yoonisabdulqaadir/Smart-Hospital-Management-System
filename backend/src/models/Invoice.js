const mongoose = require("mongoose");

const invoiceItemSchema = new mongoose.Schema(
  {
    description: { type: String, required: true, trim: true },
    amount: { type: Number, required: true, min: 0 }
  },
  { _id: false }
);

const invoiceSchema = new mongoose.Schema(
  {
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: "Hospital", required: true, index: true },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true, index: true },
    appointment: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment", default: null },
    items: { type: [invoiceItemSchema], default: [] },
    subtotal: { type: Number, required: true, min: 0 },
    tax: { type: Number, required: true, min: 0, default: 0 },
    total: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["draft", "issued", "paid", "partially_paid", "cancelled"],
      default: "issued"
    },
    paymentMethod: {
      type: String,
      enum: ["cash", "evc_plus", "edahab", "zaad", "card", "bank_transfer", "insurance", "other"],
      default: "cash"
    },
    paidAt: { type: Date, default: null }
  },
  { timestamps: true }
);

invoiceSchema.index({ hospital: 1, status: 1, createdAt: -1 });

module.exports = mongoose.model("Invoice", invoiceSchema);

