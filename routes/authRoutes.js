const express = require("express");

const router = express.Router();

const {
  register,
  login,
  profile,
} = require("../controllers/authController");

const {
  registerValidator,
  loginValidator,
} = require("../validators/authValidator");

const authMiddleware = require("../middlewares/authMiddleware");

router.post(
  "/register",
  registerValidator,
  register
);

router.post(
  "/login",
  loginValidator,
  login
);

router.get(
  "/profile",
  authMiddleware,
  profile
);

module.exports = router;