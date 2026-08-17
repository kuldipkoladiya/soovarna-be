const mongoose = require("mongoose");

const mediaSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Media asset title is required"],
      trim: true,
    },
    category: {
      type: String,
      enum: ["Banners", "Solid Gold", "925 Silver", "Die Imitation", "Lookbook", "General"],
      default: "General",
    },
    url: {
      type: String,
      required: [true, "Image URL is required"],
    },
    publicId: {
      type: String,
      default: null,
    },
    format: {
      type: String,
      default: "jpg",
    },
    size: {
      type: String,
      default: "Unknown",
    },
    dimensions: {
      type: String,
      default: "1600 x 1600",
    },
    bytes: {
      type: Number,
      default: 0,
    },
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

mediaSchema.index({ category: 1, createdAt: -1 });

module.exports = mongoose.models.Media || mongoose.model("Media", mediaSchema);
