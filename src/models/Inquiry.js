const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    inquiryType: {
      type: String,
      enum: ["bespoke-ring", "custom-carat", "sizing-help", "atelier-visit", "order-status", "general"],
      default: "general",
    },
    message: {
      type: String,
      required: [true, "Inquiry message is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: ["New", "In Discussion", "CAD Dispatched", "Closed"],
      default: "New",
    },
    adminNotes: String,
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

inquirySchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.models.Inquiry || mongoose.model("Inquiry", inquirySchema);
