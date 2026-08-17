const Stripe = require("stripe");
const Razorpay = require("razorpay");

let stripeInstance = null;
let razorpayInstance = null;

const getStripe = () => {
  if (!stripeInstance) {
    const key = process.env.STRIPE_SECRET_KEY || "sk_test_mock_dummy_key";
    stripeInstance = new Stripe(key, {
      apiVersion: "2023-10-16",
    });
  }
  return stripeInstance;
};

const getRazorpay = () => {
  if (!razorpayInstance) {
    razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_mock_key",
      key_secret: process.env.RAZORPAY_KEY_SECRET || "rzp_test_mock_secret",
    });
  }
  return razorpayInstance;
};

module.exports = {
  getStripe,
  getRazorpay,
};
