const { z } = require("zod");
const User = require("../models/User");
const { signAccessToken } = require("../utils/jwt");
const { created, ok } = require("../utils/response");

const registerSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  password: z.string().min(8),
  role: z.enum([
    "super_admin",
    "hospital_admin",
    "doctor",
    "nurse",
    "receptionist",
    "lab_tech",
    "pharmacist",
    "patient",
    "billing_officer"
  ]),
  hospital: z.string().optional()
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

const sanitizeUser = (userDoc) => ({
  id: userDoc._id,
  fullName: userDoc.fullName,
  email: userDoc.email,
  phone: userDoc.phone,
  role: userDoc.role,
  hospital: userDoc.hospital,
  isActive: userDoc.isActive,
  createdAt: userDoc.createdAt
});

const register = async (req, res) => {
  const payload = registerSchema.parse(req.body);

  const existing = await User.findOne({ email: payload.email });
  if (existing) {
    const error = new Error("Email already exists");
    error.statusCode = 409;
    throw error;
  }

  const user = await User.create({
    fullName: payload.fullName,
    email: payload.email,
    phone: payload.phone || "",
    passwordHash: payload.password,
    role: payload.role,
    hospital: payload.hospital || null
  });

  const token = signAccessToken(user);

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  return created(
    res,
    {
      token,
      user: sanitizeUser(user)
    },
    "User registered"
  );
};

const login = async (req, res) => {
  const payload = loginSchema.parse(req.body);

  const user = await User.findOne({ email: payload.email }).select("+passwordHash");
  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const passwordOk = await user.comparePassword(payload.password);
  if (!passwordOk) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  user.lastLoginAt = new Date();
  await user.save();

  const token = signAccessToken(user);
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  return ok(
    res,
    {
      token,
      user: sanitizeUser(user)
    },
    "Logged in successfully"
  );
};

const me = async (req, res) => ok(res, { user: sanitizeUser(req.user) });

module.exports = { register, login, me };
