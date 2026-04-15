const { Op, fn, col } = require("sequelize");
const bcrypt = require("bcryptjs");
const { User, Store, Rating } = require("../models");
const { USER_ROLES } = require("../utils/constants");

const makeUserFilter = (q) => {
  if (!q) return {};
  return {
    [Op.or]: [
      { name: { [Op.like]: `%${q}%` } },
      { email: { [Op.like]: `%${q}%` } },
      { address: { [Op.like]: `%${q}%` } },
      { role: { [Op.like]: `%${q}%` } },
    ],
  };
};

const makeStoreFilter = (q) => {
  if (!q) return {};
  return {
    [Op.or]: [
      { name: { [Op.like]: `%${q}%` } },
      { email: { [Op.like]: `%${q}%` } },
      { address: { [Op.like]: `%${q}%` } },
    ],
  };
};

const createUser = async (req, res) => {
  const exists = await User.findOne({ where: { email: req.body.email } });
  if (exists) return res.status(409).json({ message: "Email already exists" });
  const hash = await bcrypt.hash(req.body.password, 10);
  const user = await User.create({ ...req.body, password: hash });
  return res.status(201).json(user);
};

const createStore = async (req, res) => {
  const owner = await User.findByPk(req.body.ownerId);
  if (!owner || owner.role !== USER_ROLES.OWNER) {
    return res.status(400).json({ message: "ownerId must belong to STORE OWNER" });
  }
  const store = await Store.create(req.body);
  return res.status(201).json(store);
};

const dashboard = async (_req, res) => {
  const [totalUsers, totalStores, totalRatings] = await Promise.all([
    User.count(),
    Store.count(),
    Rating.count(),
  ]);
  res.json({ totalUsers, totalStores, totalRatings });
};

const listUsers = async (req, res) => {
  const users = await User.findAll({
    where: {
      ...makeUserFilter(req.query.q),
      ...(req.query.role ? { role: req.query.role } : {}),
    },
    order: [[req.query.sortBy || "name", req.query.order === "desc" ? "DESC" : "ASC"]],
  });
  res.json(users);
};

const listStores = async (req, res) => {
  const stores = await Store.findAll({
    where: makeStoreFilter(req.query.q),
    attributes: {
      include: [[fn("AVG", col("ratings.rating")), "avgRating"]],
    },
    include: [{ model: Rating, as: "ratings", attributes: [] }],
    group: ["Store.id"],
    order: [[req.query.sortBy || "name", req.query.order === "desc" ? "DESC" : "ASC"]],
  });
  res.json(stores);
};

const userDetails = async (req, res) => {
  const user = await User.findByPk(req.params.id, { include: [{ model: Store, as: "ownedStore" }] });
  if (!user) return res.status(404).json({ message: "User not found" });
  let ownerRating = null;
  if (user.role === USER_ROLES.OWNER && user.ownedStore) {
    const avg = await Rating.findOne({
      where: { storeId: user.ownedStore.id },
      attributes: [[fn("AVG", col("rating")), "avgRating"]],
      raw: true,
    });
    ownerRating = Number(avg?.avgRating || 0);
  }
  return res.json({ ...user.toJSON(), ownerRating });
};

module.exports = { createUser, createStore, dashboard, listUsers, listStores, userDetails };
