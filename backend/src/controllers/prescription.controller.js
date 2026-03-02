const { z } = require("zod");
const Prescription = require("../models/Prescription");
const { resolveHospitalId } = require("../utils/hospitalScope");
const { created, ok } = require("../utils/response");

const medicationSchema = z.object({
  name: z.string().min(2),
  dosage: z.string().min(1),
  frequency: z.string().min(1),
  durationDays: z.number().int().positive(),
  instructions: z.string().optional()
});

const prescriptionSchema = z.object({
  hospital: z.string().optional(),
  patient: z.string(),
  doctor: z.string(),
  appointment: z.string().optional(),
  diagnosis: z.string().min(2),
  medications: z.array(medicationSchema).min(1),
  notes: z.string().optional()
});

const createPrescription = async (req, res) => {
  const payload = prescriptionSchema.parse(req.body);
  const hospitalId = resolveHospitalId(req, payload.hospital);

  if (!hospitalId) {
    const error = new Error("Hospital is required");
    error.statusCode = 400;
    throw error;
  }

  const prescription = await Prescription.create({
    hospital: hospitalId,
    patient: payload.patient,
    doctor: payload.doctor,
    appointment: payload.appointment || null,
    diagnosis: payload.diagnosis,
    medications: payload.medications,
    notes: payload.notes || ""
  });

  return created(res, prescription, "Prescription created");
};

const listPrescriptions = async (req, res) => {
  const hospitalId = resolveHospitalId(req, req.query.hospital || null);
  const query = hospitalId ? { hospital: hospitalId } : {};

  if (req.query.patient) {
    query.patient = req.query.patient;
  }

  const prescriptions = await Prescription.find(query)
    .populate("patient", "patientId firstName lastName")
    .populate({
      path: "doctor",
      populate: { path: "user", select: "fullName" }
    })
    .sort({ createdAt: -1 });

  return ok(res, prescriptions);
};

const generatePdf = async (req, res) => {
  const prescription = await Prescription.findById(req.params.id);
  if (!prescription) {
    const error = new Error("Prescription not found");
    error.statusCode = 404;
    throw error;
  }

  if (
    req.user.role !== "super_admin" &&
    String(prescription.hospital) !== String(req.user.hospital)
  ) {
    const error = new Error("You do not have access to this prescription");
    error.statusCode = 403;
    throw error;
  }

  prescription.pdfUrl = `/exports/prescriptions/${prescription._id}.pdf`;
  await prescription.save();

  return ok(
    res,
    { pdfUrl: prescription.pdfUrl },
    "Prescription PDF generated (stub endpoint)"
  );
};

module.exports = { createPrescription, listPrescriptions, generatePdf };

