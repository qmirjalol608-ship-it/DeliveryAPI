const mongoose = require("mongoose");
const Courier = require("../models/courier");

const createCourier = async (req, res) => {
  try {
    const courier = await Courier.create(req.body);

    res.status(201).json(courier);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getCouriers = async (req, res) => {
  try {
    const couriers = await Courier.find();

    res.status(200).json(couriers);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getCourier = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid id",
      });
    }

    const courier = await Courier.findById(
      req.params.id
    );

    if (!courier) {
      return res.status(404).json({
        message: "Courier not found",
      });
    }

    res.status(200).json(courier);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateCourier = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid id",
      });
    }

    const courier =
      await Courier.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    if (!courier) {
      return res.status(404).json({
        message: "Courier not found",
      });
    }

    res.status(200).json(courier);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteCourier = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid id",
      });
    }

    const courier =
      await Courier.findByIdAndDelete(
        req.params.id
      );

    if (!courier) {
      return res.status(404).json({
        message: "Courier not found",
      });
    }

    res.status(200).json({
      message: "Courier deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createCourier,
  getCouriers,
  getCourier,
  updateCourier,
  deleteCourier,
};