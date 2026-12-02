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

router.post("/", orderValidator, createOrder);
router.get("/stats", stats);
router.get("/", getOrders);
router.get("/:id", getOrder);
router.put("/:id", updateOrderValidator, updateOrder);
router.delete("/:id", deleteOrder);

module.exports = router;
