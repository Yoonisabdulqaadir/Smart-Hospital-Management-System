const Appointment = require("../models/Appointment");
const Invoice = require("../models/Invoice");
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const { resolveHospitalId } = require("../utils/hospitalScope");
const { ok } = require("../utils/response");

const getDashboardAnalytics = async (req, res) => {
  const hospitalId = resolveHospitalId(req, req.query.hospital || null);
  const scope = hospitalId ? { hospital: hospitalId } : {};

  const now = new Date();
  const startOfDay = new Date(now);
  startOfDay.setHours(0, 0, 0, 0);
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [patientCount, doctorCount, todayAppointments, revenueAgg, statusAgg] =
    await Promise.all([
      Patient.countDocuments(scope),
      Doctor.countDocuments(scope),
      Appointment.countDocuments({
        ...scope,
        appointmentDate: { $gte: startOfDay }
      }),
      Invoice.aggregate([
        { $match: { ...scope, status: "paid", createdAt: { $gte: startOfMonth } } },
        { $group: { _id: null, totalRevenue: { $sum: "$total" } } }
      ]),
      Appointment.aggregate([
        { $match: scope },
        { $group: { _id: "$status", value: { $sum: 1 } } },
        { $sort: { value: -1 } }
      ])
    ]);

  const totalRevenue = revenueAgg[0]?.totalRevenue || 0;

  return ok(res, {
    metrics: {
      patientCount,
      doctorCount,
      todayAppointments,
      monthlyRevenue: totalRevenue
    },
    appointmentBreakdown: statusAgg
  });
};

module.exports = { getDashboardAnalytics };

