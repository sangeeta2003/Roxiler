const router = require("express").Router();
const { requireAuth, requireRole } = require("../middlewares/auth");
const { USER_ROLES } = require("../utils/constants");
const { validate } = require("../middlewares/validate");
const { createUserSchema, createStoreSchema } = require("../utils/validators");
const {
  createUser,
  createStore,
  dashboard,
  listUsers,
  listStores,
  userDetails,
} = require("../controllers/adminController");

router.use(requireAuth, requireRole(USER_ROLES.ADMIN));

router.get("/dashboard", dashboard);
router.post("/users", validate(createUserSchema), createUser);
router.post("/stores", validate(createStoreSchema), createStore);
router.get("/users", listUsers);
router.get("/users/:id", userDetails);
router.get("/stores", listStores);

module.exports = router;
