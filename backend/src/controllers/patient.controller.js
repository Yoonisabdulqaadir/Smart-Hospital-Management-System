const { z } = require("zod");
const Patient = require("../models/Patient");
const { resolveHospitalId } = require("../utils/hospitalScope");
const { created, ok } = require("../utils/response");

const createPatientSchema = z.object({
  hospital: z.string().optional(),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  gender: z.enum(["male", "female", "other"]),
  dateOfBirth: z.string(),
  phone: z.string().min(5),
  email: z.string().email().optional(),
  city: z.string().optional(),
  district: z.string().optional(),
  addressDetails: z.string().optional(),
  bloodGroup: z.string().optional(),
  allergies: z.array(z.string()).optional(),
  chronicConditions: z.array(z.string()).optional()
});

const updatePatientSchema = createPatientSchema.partial();

const createPatient = async (req, res) => {
  const payload = createPatientSchema.parse(req.body);
  const hospitalId = resolveHospitalId(req, payload.hospital);

  if (!hospitalId) {
    const error = new Error("Hospital is required");
    error.statusCode = 400;
    throw error;
  }

  const patient = await Patient.create({
    hospital: hospitalId,
    patientId: `PT-${Date.now().toString().slice(-6)}`,
    firstName: payload.firstName,
    lastName: payload.lastName,
    gender: payload.gender,
    dateOfBirth: new Date(payload.dateOfBirth),
    phone: payload.phone,
    email: payload.email || "",
    address: {
      city: payload.city || "",
      district: payload.district || "",
      details: payload.addressDetails || ""
    },
    bloodGroup: payload.bloodGroup || "",
    allergies: payload.allergies || [],
    chronicConditions: payload.chronicConditions || []
  });

  return created(res, patient, "Patient registered");
};

const listPatients = async (req, res) => {
  const hospitalId = resolveHospitalId(req, req.query.hospital || null);
  const q = req.query.q ? String(req.query.q).trim() : "";

  const query = hospitalId ? { hospital: hospitalId } : {};
  if (q) {
    query.$or = [
      { firstName: { $regex: q, $options: "i" } },
      { lastName: { $regex: q, $options: "i" } },
      { patientId: { $regex: q, $options: "i" } },
      { phone: { $regex: q, $options: "i" } }
    ];
  }

  const patients = await Patient.find(query).sort({ createdAt: -1 }).limit(200);
  return ok(res, patients);
};

const getPatient = async (req, res) => {
  const patient = await Patient.findById(req.params.id);
  if (!patient) {
    const error = new Error("Patient not found");
    error.statusCode = 404;
    throw error;
  }

  if (
    req.user.role !== "super_admin" &&
    String(patient.hospital) !== String(req.user.hospital)
  ) {
    const error = new Error("You do not have access to this patient");
    error.statusCode = 403;
    throw error;
  }

  return ok(res, patient);
};

const updatePatient = async (req, res) => {
  const payload = updatePatientSchema.parse(req.body);
  const patient = await Patient.findById(req.params.id);

  if (!patient) {
    const error = new Error("Patient not found");
    error.statusCode = 404;
    throw error;
  }

  if (
    req.user.role !== "super_admin" &&
    String(patient.hospital) !== String(req.user.hospital)
  ) {
    const error = new Error("You do not have access to this patient");
    error.statusCode = 403;
    throw error;
  }

  Object.assign(patient, {
    firstName: payload.firstName ?? patient.firstName,
    lastName: payload.lastName ?? patient.lastName,
    gender: payload.gender ?? patient.gender,
    dateOfBirth: payload.dateOfBirth ? new Date(payload.dateOfBirth) : patient.dateOfBirth,
    phone: payload.phone ?? patient.phone,
    email: payload.email ?? patient.email,
    bloodGroup: payload.bloodGroup ?? patient.bloodGroup,
    allergies: payload.allergies ?? patient.allergies,
    chronicConditions: payload.chronicConditions ?? patient.chronicConditions
  });

  patient.address = {
    city: payload.city ?? patient.address.city,
    district: payload.district ?? patient.address.district,
    details: payload.addressDetails ?? patient.address.details
  };

  await patient.save();
  return ok(res, patient, "Patient updated");
};

module.exports = { createPatient, listPatients, getPatient, updatePatient };
