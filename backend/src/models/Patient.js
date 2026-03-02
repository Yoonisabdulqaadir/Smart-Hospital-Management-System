const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: "Hospital", required: true, index: true },
    patientId: { type: String, required: true, unique: true, trim: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true
    },
    dateOfBirth: { type: Date, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: "", lowercase: true, trim: true },
    address: {
      city: { type: String, default: "" },
      district: { type: String, default: "" },
      details: { type: String, default: "" }
    },
    emergencyContact: {
      name: { type: String, default: "" },
      relation: { type: String, default: "" },
      phone: { type: String, default: "" }
    },
    bloodGroup: { type: String, default: "" },
    allergies: [{ type: String }],
    chronicConditions: [{ type: String }]
  },
  { timestamps: true }
);

patientSchema.index({ hospital: 1, firstName: 1, lastName: 1 });

module.exports = mongoose.model("Patient", patientSchema);

