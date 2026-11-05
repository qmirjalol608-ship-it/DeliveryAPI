const { body } = require("express-validator");

const registerValidator = [
  body("fullname")
    .notEmpty()
    .withMessage("fullname is required"),

  body("email")
    .isEmail()
    .withMessage("invalid email"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("password must be at least 6 characters"),
];

const loginValidator = [
  body("email")
    .isEmail()
    .withMessage("invalid email"),

  body("password")
    .notEmpty()
    .withMessage("password is required"),
];

module.exports = {
  registerValidator,
  loginValidator,
};