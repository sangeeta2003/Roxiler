const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../models");
const { USER_ROLES } = require("../utils/constants");

const signToken = (user) =>
  jwt.sign(
    { id: user.id, role: user.role, email: user.email, name: user.name },
    process.env.JWT_SECRET || "dev-secret",
    { expiresIn: "1d" }
  );

const signup = async (req, res) => {
  const exists = await User.findOne({ where: { email: req.body.email } });
  if (exists) return res.status(409).json({ message: "Email already exists" });

  const password = await bcrypt.hash(req.body.password, 10);
  const user = await User.create({ ...req.body, password, role: USER_ROLES.USER });
  return res.status(201).json({ token: signToken(user), user });
};

const login = async (req, res) => {
  const user = await User.scope("withPassword").findOne({ where: { email: req.body.email } });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const ok = await bcrypt.compare(req.body.password, user.password);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  const safeUser = await User.findByPk(user.id);
  return res.json({ token: signToken(user), user: safeUser });
};

const updatePassword = async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10);
  await User.update({ password: hash }, { where: { id: req.user.id } });
  return res.json({ message: "Password updated" });
};

module.exports = { signup, login, updatePassword };
