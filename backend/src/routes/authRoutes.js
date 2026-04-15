const router = require("express").Router();
const { signup, login, updatePassword } = require("../controllers/authController");
const { requireAuth } = require("../middlewares/auth");
const { validate } = require("../middlewares/validate");
const { signupSchema, loginSchema, passwordUpdateSchema } = require("../utils/validators");

router.post("/signup", validate(signupSchema), signup);
router.post("/login", validate(loginSchema), login);
router.patch("/password", requireAuth, validate(passwordUpdateSchema), updatePassword);

module.exports = router;
