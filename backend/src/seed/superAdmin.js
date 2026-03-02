require("dotenv").config();

const { connectDB } = require("../config/db");
const User = require("../models/User");

const run = async () => {
  await connectDB(process.env.MONGODB_URI);

  const adminEmail = process.env.SUPER_ADMIN_EMAIL || "admin@shms.so";
  const adminPassword = process.env.SUPER_ADMIN_PASSWORD || "ChangeMe123!";

  const existing = await User.findOne({ email: adminEmail });
  if (existing) {
    process.stdout.write(`Super admin already exists: ${adminEmail}\n`);
    process.exit(0);
  }

  await User.create({
    fullName: "SHMS Super Admin",
    email: adminEmail,
    passwordHash: adminPassword,
    role: "super_admin"
  });

  process.stdout.write(`Super admin created: ${adminEmail}\n`);
  process.exit(0);
};

run().catch((error) => {
  process.stderr.write(`${error.stack || error.message}\n`);
  process.exit(1);
});
