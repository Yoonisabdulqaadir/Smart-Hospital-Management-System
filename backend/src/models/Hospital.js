const mongoose = require("mongoose");

const hospitalSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    address: {
      country: { type: String, default: "Somalia" },
      city: { type: String, required: true },
      district: { type: String, default: "" },
      street: { type: String, default: "" }
    },
    phone: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    tier: {
      type: String,
      enum: ["starter", "growth", "enterprise"],
      default: "starter"
    },
    status: {
      type: String,
      enum: ["active", "suspended"],
      default: "active"
    },
    settings: {
      timezone: { type: String, default: "Africa/Mogadishu" },
      currency: { type: String, default: "USD" },
      darkModeDefault: { type: Boolean, default: false }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hospital", hospitalSchema);

