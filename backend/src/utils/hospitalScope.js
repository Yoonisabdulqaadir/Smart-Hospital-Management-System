const resolveHospitalId = (req, payloadHospitalId = null) => {
  if (req.user.role === "super_admin") {
    return payloadHospitalId || null;
  }

  if (!req.user.hospital) {
    const error = new Error("Hospital scope is required for this account");
    error.statusCode = 400;
    throw error;
  }

  return req.user.hospital;
};

module.exports = { resolveHospitalId };
