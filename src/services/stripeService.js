const { getStripe } = require("../config/payment");

/**
 * Create a Stripe Checkout Session
 * @param {Array} lineItems - items formatted for Stripe
 * @param {String} orderId - Reference internal order ID
 * @param {String} customerEmail
 * @param {String} clientUrl - Base URL for success/cancel redirects
 */
const createStripeCheckoutSession = async ({
  lineItems,
  orderNumber,
  customerEmail,
  clientUrl,
  metadata = {},
}) => {
  const stripe = getStripe();
  const domain = clientUrl || process.env.CLIENT_URL || "http://localhost:3000";

  try {
    const formattedLineItems = lineItems.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: {
          name: item.productName || "Fine Jewelry Piece",
          images: item.image ? [item.image.startsWith("http") ? item.image : `${domain}${item.image}`] : [],
          description: `${item.metal || "Solid Precious Metal"} - ${item.size || "Standard"}`,
        },
        unit_amount: Math.round(item.price * 100), // in paise
      },
      quantity: item.quantity || 1,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: formattedLineItems,
      mode: "payment",
      customer_email: customerEmail,
      client_reference_id: orderNumber,
      metadata: {
        orderNumber,
        ...metadata,
      },
      success_url: `${domain}/checkout?status=success&session_id={CHECKOUT_SESSION_ID}&orderRef=${orderNumber}`,
      cancel_url: `${domain}/checkout?status=cancelled&orderRef=${orderNumber}`,
    });

    return session;
  } catch (error) {
    if (
      process.env.STRIPE_SECRET_KEY?.includes("Mock") ||
      process.env.STRIPE_SECRET_KEY === "your_stripe_secret_key"
    ) {
      console.warn("⚠️ Using Simulated Stripe Checkout Session for development.");
      return {
        id: `cs_test_mock_${Date.now()}`,
        url: `${domain}/checkout?status=success&mock_stripe=true&orderRef=${orderNumber}`,
        payment_status: "unpaid",
      };
    }
    throw error;
  }
};

module.exports = {
  createStripeCheckoutSession,
};
