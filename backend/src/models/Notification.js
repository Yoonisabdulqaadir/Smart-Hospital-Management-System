const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: "Hospital", required: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    channel: {
      type: String,
      enum: ["in_app", "sms", "email"],
      default: "in_app"
    },
    type: {
      type: String,
      enum: ["success", "info", "warning", "error"],
      default: "info"
    },
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    status: { type: String, enum: ["queued", "sent", "failed", "read"], default: "queued" },
    metadata: { type: Object, default: {} }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
