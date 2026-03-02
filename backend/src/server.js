require("dotenv").config();

const app = require("./app");
const { connectDB } = require("./config/db");

const port = Number(process.env.PORT || 5000);

const start = async () => {
  await connectDB(process.env.MONGODB_URI);
  app.listen(port, () => {
    process.stdout.write(`SHMS backend running on http://localhost:${port}\n`);
  });
};

start().catch((error) => {
  process.stderr.write(`Failed to start backend: ${error.message}\n`);
  process.exit(1);
});

