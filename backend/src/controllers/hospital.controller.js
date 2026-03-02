const { z } = require("zod");
const Hospital = require("../models/Hospital");
const { created, ok } = require("../utils/response");

const hospitalSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  phone: z.string().min(5),
  email: z.string().email(),
  tier: z.enum(["starter", "growth", "enterprise"]).optional(),
  city: z.string().min(2),
  district: z.string().optional(),
  street: z.string().optional()
});

const createHospital = async (req, res) => {
  const payload = hospitalSchema.parse(req.body);

  const hospital = await Hospital.create({
    name: payload.name,
    slug: payload.slug.toLowerCase(),
    phone: payload.phone,
    email: payload.email,
    tier: payload.tier || "starter",
    address: {
      city: payload.city,
      district: payload.district || "",
      street: payload.street || "",
      country: "Somalia"
    }
  });

  return created(res, hospital, "Hospital created");
};

const listHospitals = async (_req, res) => {
  const hospitals = await Hospital.find().sort({ createdAt: -1 });
  return ok(res, hospitals);
};

module.exports = { createHospital, listHospitals };
