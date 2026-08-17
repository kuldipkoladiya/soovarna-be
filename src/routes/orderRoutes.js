const express = require("express");
const router = express.Router();
const {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
} = require("../controllers/orderController");

router.route("/")
  .get(getAllOrders)
  .post(createOrder);

router.route("/:id")
  .get(getOrderById);

router.patch("/:id/status", updateOrderStatus);

module.exports = router;
