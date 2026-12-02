const express = require("express");
const router = express.Router();

const {
  createCourier,
  getCouriers,
  getCourier,
  updateCourier,
  deleteCourier,
} = require("../controllers/courierController");

router.post("/", createCourier);
router.get("/", getCouriers);
router.get("/:id", getCourier);
router.put("/:id", updateCourier);
router.delete("/:id", deleteCourier);

module.exports = router;
