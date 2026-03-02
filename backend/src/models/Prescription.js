const mongoose = require("mongoose");

const medicationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    dosage: { type: String, required: true, trim: true },
    frequency: { type: String, required: true, trim: true },
    durationDays: { type: Number, required: true, min: 1 },
    instructions: { type: String, default: "" }
  },
  { _id: false }
);

const prescriptionSchema = new mongoose.Schema(
  {
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: "Hospital", required: true, index: true },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true, index: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true, index: true },
    appointment: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment", default: null },
    diagnosis: { type: String, required: true },
    medications: { type: [medicationSchema], default: [] },
    notes: { type: String, default: "" },
    pdfUrl: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Prescription", prescriptionSchema);

