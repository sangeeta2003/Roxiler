const router = require("express").Router();
const { requireAuth, requireRole } = require("../middlewares/auth");
const { USER_ROLES } = require("../utils/constants");
const { validate } = require("../middlewares/validate");
const { ratingSchema } = require("../utils/validators");
const { listStoresForUser, upsertRating, ownerDashboard } = require("../controllers/storeController");

router.get("/", requireAuth, requireRole(USER_ROLES.USER), listStoresForUser);
router.post("/:storeId/rating", requireAuth, requireRole(USER_ROLES.USER), validate(ratingSchema), upsertRating);
router.get("/owner/dashboard", requireAuth, requireRole(USER_ROLES.OWNER), ownerDashboard);

module.exports = router;
