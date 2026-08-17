const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
  productId: String,
  productName: { type: String, required: true },
  category: String,
  materialCategory: {
    type: String,
    enum: ["gold", "silver", "imitation"],
  },
  metal: String,
  carat: String,
  size: String,
  engraving: String,
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
  image: String,
});

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
    },
    customerName: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
    },
    customerEmail: {
      type: String,
      required: [true, "Customer email is required"],
      trim: true,
    },
    customerPhone: {
      type: String,
      required: [true, "Customer phone is required"],
      trim: true,
    },
    shippingAddress: {
      type: String,
      required: [true, "Shipping address is required"],
    },
    city: String,
    state: String,
    postalCode: String,
    country: {
      type: String,
      default: "India",
    },
    items: [orderItemSchema],
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      default: "INR",
    },
    paymentMethod: {
      type: String,
      enum: ["Credit Card", "UPI / QR", "Bank Wire", "Stripe", "Razorpay", "Cash on Delivery"],
      default: "Credit Card",
    },
    paymentStatus: {
      type: String,
      enum: ["Paid", "Pending Verification", "Refunded", "Failed"],
      default: "Pending Verification",
    },
    fulfillmentStatus: {
      type: String,
      enum: [
        "Order Placed",
        "In CAD Bench",
        "Setting Diamonds",
        "Quality Inspection",
        "Dispatched",
        "Delivered",
      ],
      default: "Order Placed",
    },
    paymentGatewayDetails: {
      gateway: String,
      razorpayOrderId: String,
      razorpayPaymentId: String,
      razorpaySignature: String,
      stripeSessionId: String,
      stripePaymentIntentId: String,
    },
    trackingNumber: String,
    notes: String,
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: function (doc, ret) {
        ret.id = ret._id.toString();
        return ret;
      },
    },
  }
);

orderSchema.index({ customerEmail: 1 });
orderSchema.index({ createdAt: -1 });

module.exports = mongoose.models.Order || mongoose.model("Order", orderSchema);
