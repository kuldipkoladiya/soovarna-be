const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    customId: {
      type: String,
      unique: true,
      sparse: true,
    },
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["Rings", "Bracelets", "Earrings", "Necklaces"],
    },
    materialCategory: {
      type: String,
      required: true,
      enum: ["gold", "silver", "imitation"],
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: 0,
    },
    rating: {
      type: Number,
      default: 5.0,
      min: 0,
      max: 5,
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
    images: {
      type: [String],
      default: [],
    },
    metals: {
      type: [String],
      default: [],
    },
    carats: {
      type: [String],
      default: [],
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    specs: {
      type: Map,
      of: String,
      default: {},
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: function (doc, ret) {
        ret.id = ret.customId || ret._id.toString();
        return ret;
      },
    },
  }
);

productSchema.index({ name: "text", description: "text" });
productSchema.index({ category: 1, materialCategory: 1 });

module.exports = mongoose.models.Product || mongoose.model("Product", productSchema);
