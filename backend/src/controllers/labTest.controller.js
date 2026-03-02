const { z } = require("zod");
const LabTest = require("../models/LabTest");
const { resolveHospitalId } = require("../utils/hospitalScope");
const { created, ok } = require("../utils/response");

const createLabTestSchema = z.object({
  hospital: z.string().optional(),
  patient: z.string(),
  orderedBy: z.string(),
  testName: z.string().min(2)
});

const updateLabResultSchema = z.object({
  status: z
    .enum(["requested", "sample_collected", "processing", "completed", "cancelled"])
    .optional(),
  resultSummary: z.string().optional(),
  resultDate: z.string().optional()
});

const createLabTest = async (req, res) => {
  const payload = createLabTestSchema.parse(req.body);
  const hospitalId = resolveHospitalId(req, payload.hospital);

  if (!hospitalId) {
    const error = new Error("Hospital is required");
    error.statusCode = 400;
    throw error;
  }

  const labTest = await LabTest.create({
    hospital: hospitalId,
    patient: payload.patient,
    orderedBy: payload.orderedBy,
    testName: payload.testName
  });

  return created(res, labTest, "Lab test requested");
};

const updateLabResult = async (req, res) => {
  const payload = updateLabResultSchema.parse(req.body);
  const labTest = await LabTest.findById(req.params.id);

  if (!labTest) {
    const error = new Error("Lab test not found");
    error.statusCode = 404;
    throw error;
  }

  if (
    req.user.role !== "super_admin" &&
    String(labTest.hospital) !== String(req.user.hospital)
  ) {
    const error = new Error("You do not have access to this lab test");
    error.statusCode = 403;
    throw error;
  }

  if (payload.status) {
    labTest.status = payload.status;
  }
  if (payload.resultSummary !== undefined) {
    labTest.resultSummary = payload.resultSummary;
  }
  if (payload.resultDate) {
    labTest.resultDate = new Date(payload.resultDate);
  }

  await labTest.save();
  return ok(res, labTest, "Lab test updated");
};

const listLabTests = async (req, res) => {
  const hospitalId = resolveHospitalId(req, req.query.hospital || null);
  const query = hospitalId ? { hospital: hospitalId } : {};

  if (req.query.patient) {
    query.patient = req.query.patient;
  }
  if (req.query.status) {
    query.status = req.query.status;
  }

  const tests = await LabTest.find(query)
    .populate("patient", "patientId firstName lastName")
    .sort({ createdAt: -1 });

  return ok(res, tests);
};

module.exports = { createLabTest, updateLabResult, listLabTests };
