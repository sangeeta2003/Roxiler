require("dotenv").config();
const bcrypt = require("bcryptjs");
const app = require("./app");
const { sequelize, User } = require("./models");
const { USER_ROLES } = require("./utils/constants");

const PORT = Number(process.env.PORT || 5000);

const bootstrapAdmin = async () => {
  const adminEmail = process.env.DEFAULT_ADMIN_EMAIL || "admin@roxiler.com";
  const adminExists = await User.findOne({ where: { email: adminEmail } });
  if (adminExists) return;

  const password = await bcrypt.hash(process.env.DEFAULT_ADMIN_PASSWORD || "Admin@123", 10);
  await User.create({
    name: "Default System Administrator",
    email: adminEmail,
    address: "Default admin address",
    password,
    role: USER_ROLES.ADMIN,
  });
};

const start = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    await bootstrapAdmin();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
};

start();
