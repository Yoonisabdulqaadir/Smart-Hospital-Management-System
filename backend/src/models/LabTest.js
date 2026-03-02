const mongoose = require("mongoose");

const labTestSchema = new mongoose.Schema(
  {
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: "Hospital", required: true, index: true },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true, index: true },
    orderedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    testName: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["requested", "sample_collected", "processing", "completed", "cancelled"],
      default: "requested"
    },
    resultSummary: { type: String, default: "" },
    resultDate: { type: Date, default: null },
    attachments: [{ type: String }]
  },
  { timestamps: true }
);

labTestSchema.index({ hospital: 1, patient: 1, status: 1 });

module.exports = mongoose.model("LabTest", labTestSchema);

