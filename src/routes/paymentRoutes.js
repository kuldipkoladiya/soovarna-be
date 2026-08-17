const express = require("express");
const router = express.Router();
const {
  createRazorpayOrderIntent,
  verifyRazorpayPayment,
  createStripeSessionIntent,
} = require("../controllers/paymentController");

// Razorpay routes
router.post("/razorpay/create-order", createRazorpayOrderIntent);
router.post("/razorpay/verify", verifyRazorpayPayment);

// Stripe routes
router.post("/stripe/create-session", createStripeSessionIntent);

module.exports = router;
