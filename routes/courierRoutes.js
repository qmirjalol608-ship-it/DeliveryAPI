const express = require("express");

const router = express.Router();

const {
  createCourier,
  getCouriers,
  getCourier,
  updateCourier,
  deleteCourier,
} = require("../controllers/courierController");

const authMiddleware = require("../middlewares/authMiddleware");
const authorizeRoles = require("../middlewares/roleMiddleware");

router.post(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  createCourier
);

router.get(
  "/",
  authMiddleware,
  getCouriers
);

router.get(
  "/:id",
  authMiddleware,
  getCourier
);

router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  updateCourier
);

router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  deleteCourier
);

module.exports = router;