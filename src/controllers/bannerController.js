const Banner = require("../models/Banner");

const DEFAULT_BANNER_DATA = {
  // Home Hero
  heroImage: "/hero2.png",
  heroVideo: "/videos/hero-jewelry.mp4",
  heroTagline: "THE ART OF FINE JEWELRY",
  heroHeadingLine1: "TIMELESS",
  heroHeadingLine2: "ELEGANCE",
  heroButtonText: "DISCOVER COLLECTION",

  // Home Editorial Section
  editorialLeftImage: "/editorial_left.jpg",
  editorialCenterImage: "/login.jpg",
  editorialRightImage: "/necklace_product.jpg",
  editorialBadgeTitle: "THE ART OF",
  editorialBadgeSubtitle: "GEOMETRY",

  // Material Collections
  materialGoldImage: "/editorial_left.jpg",
  materialGoldTitle: "SOLID GOLD JEWELRY",
  materialGoldSubtitle: "18K & 22K Fine Gold",
  materialSilverImage: "/earrings_product.jpg",
  materialSilverTitle: "925 STERLING SILVER",
  materialSilverSubtitle: "Rhodium & Platinum Finish",
  materialImitationImage: "/001.jpg",
  materialImitationTitle: "DIE IMITATION JEWELRY",
  materialImitationSubtitle: "Designer & Bridal Die-Cast",

  // Full Width Lookbook
  fullWidthLookImage: "/THE BEAUTY OF SIMPLICITY.jpg",
  fullWidthLookTitle: "THE BEAUTY OF SIMPLICITY",
  fullWidthLookSubtitle: "A continuous flow of pure radiance.",

  // Categories
  categoryRingsImage: "/ENGAGEMENT RINGS.jpg",
  categoryBraceletsImage:
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
  categoryEarringsImage: "/DIAMOND EARRINGS.jpg",
  categoryNecklacesImage:
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",

  // Inner Pages
  aboutHeroImage: "/editorial_left.jpg",
  aboutStoryImage: "/hero2.png",
  educationDiamondImage: "/product-ring.png",
  contactSalonImage: "/editorial_left.jpg",
};

// In-memory store for instant fallback if DB is offline
let inMemoryBanners = { ...DEFAULT_BANNER_DATA };

// @desc    Get complete site banner and visuals configuration
// @route   GET /api/banners
// @access  Public
const getSiteVisuals = async (req, res) => {
  try {
    let bannerDoc = null;
    try {
      bannerDoc = await Banner.findOne({ key: "default_site_visuals" });
    } catch (e) {
      console.warn("DB offline in getSiteVisuals, using cache:", e.message);
    }

    if (!bannerDoc) {
      return res.json({
        success: true,
        data: inMemoryBanners,
      });
    }

    return res.json({
      success: true,
      data: bannerDoc,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update site banner and visuals configuration
// @route   PUT /api/banners
// @access  Private/Admin
const updateSiteVisuals = async (req, res) => {
  try {
    const updates = req.body;
    inMemoryBanners = { ...inMemoryBanners, ...updates };

    let updatedDoc = null;
    try {
      updatedDoc = await Banner.findOneAndUpdate(
        { key: "default_site_visuals" },
        { $set: updates },
        { new: true, upsert: true }
      );
    } catch (e) {
      console.warn("DB offline in updateSiteVisuals, saved to in-memory:", e.message);
    }

    res.json({
      success: true,
      message: "Site visual assets and banner configuration updated successfully.",
      data: updatedDoc || inMemoryBanners,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Reset site visual banners to factory atelier defaults
// @route   POST /api/banners/reset
// @access  Private/Admin
const resetSiteVisuals = async (req, res) => {
  try {
    inMemoryBanners = { ...DEFAULT_BANNER_DATA };

    try {
      await Banner.findOneAndUpdate(
        { key: "default_site_visuals" },
        { $set: DEFAULT_BANNER_DATA },
        { new: true, upsert: true }
      );
    } catch (e) {
      console.warn("DB offline in resetSiteVisuals:", e.message);
    }

    res.json({
      success: true,
      message: "Site banners reset to default editorial settings.",
      data: DEFAULT_BANNER_DATA,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getSiteVisuals,
  updateSiteVisuals,
  resetSiteVisuals,
  DEFAULT_BANNER_DATA,
};
