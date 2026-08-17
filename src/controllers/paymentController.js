const { createRazorpayOrder, verifyRazorpaySignature } = require("../services/razorpayService");
const { createStripeCheckoutSession } = require("../services/stripeService");
const Order = require("../models/Order");

// @desc    Create Razorpay Order Intent
// @route   POST /api/payments/razorpay/create-order
// @access  Public
const createRazorpayOrderIntent = async (req, res) => {
  try {
    const { amount, receipt, notes } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: "Valid amount is required." });
    }

    const order = await createRazorpayOrder(amount, receipt, notes);

    res.json({
      success: true,
      keyId: process.env.RAZORPAY_KEY_ID || "rzp_test_mock_key",
      order,
    });
  } catch (error) {
    console.error("Razorpay Order Creation Error:", error);
    res.status(500).json({ success: false, message: error.message || "Failed to initiate Razorpay transaction." });
  }
};

// @desc    Verify Razorpay Payment Signature
// @route   POST /api/payments/razorpay/verify
// @access  Public
const verifyRazorpayPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderNumber } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id) {
      return res.status(400).json({ success: false, message: "Incomplete payment verification payload." });
    }

    const isValid = verifyRazorpaySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);

    if (!isValid) {
      return res.status(400).json({ success: false, message: "Invalid payment signature verification failed." });
    }

    // Update order status if orderNumber provided
    if (orderNumber) {
      try {
        await Order.findOneAndUpdate(
          { orderNumber },
          {
            $set: {
              paymentStatus: "Paid",
              "paymentGatewayDetails.gateway": "Razorpay",
              "paymentGatewayDetails.razorpayOrderId": razorpay_order_id,
              "paymentGatewayDetails.razorpayPaymentId": razorpay_payment_id,
              "paymentGatewayDetails.razorpaySignature": razorpay_signature,
            },
          }
        );
      } catch (e) {
        console.warn("DB update error on payment verify:", e.message);
      }
    }

    res.json({
      success: true,
      message: "Payment successfully verified and captured.",
      paymentId: razorpay_payment_id,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create Stripe Checkout Session
// @route   POST /api/payments/stripe/create-session
// @access  Public
const createStripeSessionIntent = async (req, res) => {
  try {
    const { items, orderNumber, customerEmail, clientUrl } = req.body;

    if (!items || !items.length || !orderNumber) {
      return res.status(400).json({ success: false, message: "Missing items or order reference for Stripe checkout." });
    }

    const session = await createStripeCheckoutSession({
      lineItems: items,
      orderNumber,
      customerEmail: customerEmail || "client@soovarnajewels.com",
      clientUrl: clientUrl || process.env.CLIENT_URL,
    });

    res.json({
      success: true,
      sessionId: session.id,
      url: session.url,
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || "pk_test_mock_dummy",
    });
  } catch (error) {
    console.error("Stripe Session Creation Error:", error);
    res.status(500).json({ success: false, message: error.message || "Failed to initialize Stripe checkout." });
  }
};

module.exports = {
  createRazorpayOrderIntent,
  verifyRazorpayPayment,
  createStripeSessionIntent,
};
