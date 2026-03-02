const { z } = require("zod");
const Notification = require("../models/Notification");
const { resolveHospitalId } = require("../utils/hospitalScope");
const { created, ok } = require("../utils/response");

const createNotificationSchema = z.object({
  hospital: z.string().optional(),
  user: z.string(),
  channel: z.enum(["in_app", "sms", "email"]).optional(),
  type: z.enum(["success", "info", "warning", "error"]).optional(),
  title: z.string().min(2),
  message: z.string().min(2)
});

const createNotification = async (req, res) => {
  const payload = createNotificationSchema.parse(req.body);
  const hospitalId = resolveHospitalId(req, payload.hospital);

  if (!hospitalId) {
    const error = new Error("Hospital is required");
    error.statusCode = 400;
    throw error;
  }

  const notification = await Notification.create({
    hospital: hospitalId,
    user: payload.user,
    channel: payload.channel || "in_app",
    type: payload.type || "info",
    title: payload.title,
    message: payload.message,
    status: payload.channel === "in_app" ? "read" : "queued"
  });

  return created(res, notification, "Notification created");
};

const listNotifications = async (req, res) => {
  const hospitalId = resolveHospitalId(req, req.query.hospital || null);
  const query = hospitalId ? { hospital: hospitalId } : {};

  if (req.query.user) {
    query.user = req.query.user;
  }

  const notifications = await Notification.find(query).sort({ createdAt: -1 }).limit(100);
  return ok(res, notifications);
};

module.exports = { createNotification, listNotifications };

