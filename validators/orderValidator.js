const { body } = require("express-validator");

const orderValidator = [
  body("customerName")
    .notEmpty()
    .withMessage("Customer name is required"),

  body("address")
    .notEmpty()
    .withMessage("Address is required"),

  body("price")
    .isFloat({ gt: 0 })
    .withMessage("Price must be greater than 0"),

  body("status")
    .optional()
    .isIn(["pending", "on_the_way", "delivered", "cancelled"])
    .withMessage("Invalid status"),

  body("courier")
    .notEmpty()
    .withMessage("Courier is required"),
];

const updateOrderValidator = [
  body("price")
    .optional()
    .isFloat({ gt: 0 })
    .withMessage("Price must be greater than 0"),

  body("status")
    .optional()
    .isIn(["pending", "on_the_way", "delivered", "cancelled"])
    .withMessage("Invalid status"),
];

module.exports = {
  orderValidator,
  updateOrderValidator,
};