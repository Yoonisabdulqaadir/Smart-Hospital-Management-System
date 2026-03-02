const { z } = require("zod");
const Doctor = require("../models/Doctor");
const { resolveHospitalId } = require("../utils/hospitalScope");
const { created, ok } = require("../utils/response");

const doctorSchema = z.object({
  user: z.string(),
  hospital: z.string().optional(),
  specialization: z.string().min(2),
  licenseNumber: z.string().min(3),
  consultationFee: z.number().nonnegative().optional(),
  availability: z
    .array(
      z.object({
        day: z.enum([
          "monday",
          "tuesday",
          "wednesday",
          "thursday",
          "friday",
          "saturday",
          "sunday"
        ]),
        from: z.string(),
        to: z.string()
      })
    )
    .optional()
});

const createDoctor = async (req, res) => {
  const payload = doctorSchema.parse(req.body);
  const hospitalId = resolveHospitalId(req, payload.hospital);

  if (!hospitalId) {
    const error = new Error("Hospital is required");
    error.statusCode = 400;
    throw error;
  }

  const doctor = await Doctor.create({
    user: payload.user,
    hospital: hospitalId,
    specialization: payload.specialization,
    licenseNumber: payload.licenseNumber,
    consultationFee: payload.consultationFee || 0,
    availability: payload.availability || []
  });

  return created(res, doctor, "Doctor profile created");
};

const listDoctors = async (req, res) => {
  const hospitalId = resolveHospitalId(req, req.query.hospital || null);
  const query = hospitalId ? { hospital: hospitalId } : {};
  const doctors = await Doctor.find(query)
    .populate("user", "fullName email role phone")
    .sort({ createdAt: -1 });
  return ok(res, doctors);
};

module.exports = { createDoctor, listDoctors };
