const crypto = require("crypto");
const { getRazorpay } = require("../config/payment");

/**
 * Create a Razorpay order
 * @param {Number} amountInINR - Amount in Indian Rupees
 * @param {String} receipt - Unique order receipt reference
 * @param {Object} notes - Extra metadata
 */
const createRazorpayOrder = async (amountInINR, receipt, notes = {}) => {
  const razorpay = getRazorpay();
  const options = {
    amount: Math.round(amountInINR * 100), // Amount in paise
    currency: "INR",
    receipt: receipt || `rec_${Date.now()}`,
    notes: {
      brand: "Soovarna Fine Jewels",
      ...notes,
    },
  };

  try {
    const order = await razorpay.orders.create(options);
    return order;
  } catch (error) {
    // If mock keys are active, provide a graceful mock order so checkout works in test environment
    if (
      process.env.RAZORPAY_KEY_ID?.includes("test_mock") ||
      process.env.RAZORPAY_KEY_ID === "your_key_id"
    ) {
      console.warn("⚠️ Using Simulated Razorpay Order response for development.");
      return {
        id: `order_mock_${Date.now()}`,
        entity: "order",
        amount: options.amount,
        amount_paid: 0,
        amount_due: options.amount,
        currency: "INR",
        receipt: options.receipt,
        status: "created",
        attempts: 0,
        notes: options.notes,
        created_at: Math.floor(Date.now() / 1000),
      };
    }
    throw error;
  }
};

/**
 * Verify Razorpay payment signature
 * @param {String} razorpayOrderId
 * @param {String} razorpayPaymentId
 * @param {String} razorpaySignature
 * @returns {Boolean}
 */
const verifyRazorpaySignature = (razorpayOrderId, razorpayPaymentId, razorpaySignature) => {
  const secret = process.env.RAZORPAY_KEY_SECRET || "rzp_test_mock_secret";
  
  if (razorpayOrderId?.startsWith("order_mock_")) {
    return true; // Valid in simulated test mode
  }

  const generatedSignature = crypto
    .createHmac("sha256", secret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest("hex");

  return generatedSignature === razorpaySignature;
};

module.exports = {
  createRazorpayOrder,
  verifyRazorpaySignature,
};
