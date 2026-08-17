const mongoose = require("mongoose");

const bannerSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "default_site_visuals",
      unique: true,
    },
    // Home Hero
    heroImage: { type: String, default: "/hero2.png" },
    heroVideo: { type: String, default: "/videos/hero-jewelry.mp4" },
    heroTagline: { type: String, default: "THE ART OF FINE JEWELRY" },
    heroHeadingLine1: { type: String, default: "TIMELESS" },
    heroHeadingLine2: { type: String, default: "ELEGANCE" },
    heroButtonText: { type: String, default: "DISCOVER COLLECTION" },

    // Home Editorial Section
    editorialLeftImage: { type: String, default: "/editorial_left.jpg" },
    editorialCenterImage: { type: String, default: "/login.jpg" },
    editorialRightImage: { type: String, default: "/necklace_product.jpg" },
    editorialBadgeTitle: { type: String, default: "THE ART OF" },
    editorialBadgeSubtitle: { type: String, default: "GEOMETRY" },

    // Material Collections
    materialGoldImage: { type: String, default: "/editorial_left.jpg" },
    materialGoldTitle: { type: String, default: "SOLID GOLD JEWELRY" },
    materialGoldSubtitle: { type: String, default: "18K & 22K Fine Gold" },
    materialSilverImage: { type: String, default: "/earrings_product.jpg" },
    materialSilverTitle: { type: String, default: "925 STERLING SILVER" },
    materialSilverSubtitle: { type: String, default: "Rhodium & Platinum Finish" },
    materialImitationImage: { type: String, default: "/001.jpg" },
    materialImitationTitle: { type: String, default: "DIE IMITATION JEWELRY" },
    materialImitationSubtitle: { type: String, default: "Designer & Bridal Die-Cast" },

    // Full Width Lookbook
    fullWidthLookImage: { type: String, default: "/THE BEAUTY OF SIMPLICITY.jpg" },
    fullWidthLookTitle: { type: String, default: "THE BEAUTY OF SIMPLICITY" },
    fullWidthLookSubtitle: { type: String, default: "A continuous flow of pure radiance." },

    // Categories
    categoryRingsImage: { type: String, default: "/ENGAGEMENT RINGS.jpg" },
    categoryBraceletsImage: {
      type: String,
      default: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
    },
    categoryEarringsImage: { type: String, default: "/DIAMOND EARRINGS.jpg" },
    categoryNecklacesImage: {
      type: String,
      default: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
    },

    // Inner Pages
    aboutHeroImage: { type: String, default: "/editorial_left.jpg" },
    aboutStoryImage: { type: String, default: "/hero2.png" },
    educationDiamondImage: { type: String, default: "/product-ring.png" },
    contactSalonImage: { type: String, default: "/editorial_left.jpg" },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.models.Banner || mongoose.model("Banner", bannerSchema);
