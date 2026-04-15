const { Op, fn, col } = require("sequelize");
const { Store, Rating, User } = require("../models");

const listStoresForUser = async (req, res) => {
  const where = {
    ...(req.query.q
      ? {
          [Op.or]: [
            { name: { [Op.like]: `%${req.query.q}%` } },
            { address: { [Op.like]: `%${req.query.q}%` } },
          ],
        }
      : {}),
  };

  const stores = await Store.findAll({
    where,
    attributes: {
      include: [[fn("AVG", col("ratings.rating")), "overallRating"]],
    },
    include: [
      { model: Rating, as: "ratings", attributes: [] },
      {
        model: Rating,
        as: "myRatingRef",
        required: false,
        where: { userId: req.user.id },
        attributes: ["rating"],
      },
    ],
    group: ["Store.id", "myRatingRef.id"],
    order: [[req.query.sortBy || "name", req.query.order === "desc" ? "DESC" : "ASC"]],
  });

  const output = stores.map((s) => ({
    ...s.toJSON(),
    myRating: s.myRatingRef?.rating || null,
  }));

  res.json(output);
};

const upsertRating = async (req, res) => {
  const store = await Store.findByPk(req.params.storeId);
  if (!store) return res.status(404).json({ message: "Store not found" });

  const [rating, created] = await Rating.findOrCreate({
    where: { userId: req.user.id, storeId: store.id },
    defaults: { userId: req.user.id, storeId: store.id, rating: req.body.rating },
  });

  if (!created) {
    rating.rating = req.body.rating;
    await rating.save();
  }
  res.json({ message: "Rating submitted", rating });
};

const ownerDashboard = async (req, res) => {
  const store = await Store.findOne({ where: { ownerId: req.user.id } });
  if (!store) return res.status(404).json({ message: "No store mapped to owner" });

  const [avg, ratings] = await Promise.all([
    Rating.findOne({
      where: { storeId: store.id },
      attributes: [[fn("AVG", col("rating")), "avgRating"]],
      raw: true,
    }),
    Rating.findAll({
      where: { storeId: store.id },
      include: [{ model: User, as: "user", attributes: ["id", "name", "email", "address"] }],
      order: [["createdAt", "DESC"]],
    }),
  ]);

  res.json({
    store,
    averageRating: Number(avg?.avgRating || 0),
    ratedUsers: ratings.map((r) => ({ ...r.user.toJSON(), rating: r.rating })),
  });
};

module.exports = { listStoresForUser, upsertRating, ownerDashboard };
