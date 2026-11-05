const express = require("express");

const router = express.Router();

const {
  createOrder,
  getOrders,
  getOrder,
  updateOrder,
  deleteOrder,
  stats,
} = require("../controllers/orderController");

const {
  orderValidator,
  updateOrderValidator,
} = require("../validators/orderValidator");

const authMiddleware = require("../middlewares/authMiddleware");
const authorizeRoles = require("../middlewares/roleMiddleware");

router.post(
  "/",
  authMiddleware,
  authorizeRoles("admin", "manager"),
  orderValidator,
  createOrder
);

router.get(
  "/stats",
  authMiddleware,
  authorizeRoles("admin", "manager"),
  stats
);

router.get("/", authMiddleware, getOrders);

router.get("/:id", authMiddleware, getOrder);

router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("admin", "manager"),
  updateOrderValidator,
  updateOrder
);

router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  deleteOrder
);

module.exports = router;
