const { z } = require("zod");
const Appointment = require("../models/Appointment");
const { resolveHospitalId } = require("../utils/hospitalScope");
const { created, ok } = require("../utils/response");

const appointmentSchema = z.object({
  hospital: z.string().optional(),
  patient: z.string(),
  doctor: z.string(),
  appointmentDate: z.string(),
  startTime: z.string().min(3),
  endTime: z.string().min(3),
  reason: z.string().optional(),
  notes: z.string().optional()
});

const statusSchema = z.object({
  status: z.enum([
    "scheduled",
    "checked_in",
    "in_progress",
    "completed",
    "cancelled",
    "no_show"
  ])
});

const createAppointment = async (req, res) => {
  const payload = appointmentSchema.parse(req.body);
  const hospitalId = resolveHospitalId(req, payload.hospital);

  if (!hospitalId) {
    const error = new Error("Hospital is required");
    error.statusCode = 400;
    throw error;
  }

  const appointment = await Appointment.create({
    hospital: hospitalId,
    patient: payload.patient,
    doctor: payload.doctor,
    appointmentDate: new Date(payload.appointmentDate),
    startTime: payload.startTime,
    endTime: payload.endTime,
    reason: payload.reason || "",
    notes: payload.notes || ""
  });

  return created(res, appointment, "Appointment created");
};

const listAppointments = async (req, res) => {
  const hospitalId = resolveHospitalId(req, req.query.hospital || null);
  const query = hospitalId ? { hospital: hospitalId } : {};

  if (req.query.status) {
    query.status = req.query.status;
  }
  if (req.query.doctor) {
    query.doctor = req.query.doctor;
  }
  if (req.query.date) {
    const day = new Date(req.query.date);
    const nextDay = new Date(day);
    nextDay.setDate(nextDay.getDate() + 1);
    query.appointmentDate = { $gte: day, $lt: nextDay };
  }

  const appointments = await Appointment.find(query)
    .populate("patient", "patientId firstName lastName phone")
    .populate({
      path: "doctor",
      populate: { path: "user", select: "fullName" }
    })
    .sort({ appointmentDate: 1, startTime: 1 });

  return ok(res, appointments);
};

const updateAppointmentStatus = async (req, res) => {
  const payload = statusSchema.parse(req.body);
  const appointment = await Appointment.findById(req.params.id);

  if (!appointment) {
    const error = new Error("Appointment not found");
    error.statusCode = 404;
    throw error;
  }

  if (
    req.user.role !== "super_admin" &&
    String(appointment.hospital) !== String(req.user.hospital)
  ) {
    const error = new Error("You do not have access to this appointment");
    error.statusCode = 403;
    throw error;
  }

  appointment.status = payload.status;
  await appointment.save();

  return ok(res, appointment, "Appointment updated");
};

module.exports = { createAppointment, listAppointments, updateAppointmentStatus };

