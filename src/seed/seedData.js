const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const User = require("../models/User");
const Product = require("../models/Product");
const Banner = require("../models/Banner");
const Media = require("../models/Media");
const Order = require("../models/Order");
const Inquiry = require("../models/Inquiry");

const { INITIAL_PRODUCTS } = require("../controllers/productController");
const { DEFAULT_BANNER_DATA } = require("../controllers/bannerController");
const { INITIAL_MEDIA_DATA } = require("../controllers/mediaController");
const { INITIAL_ORDERS } = require("../controllers/orderController");
const { INITIAL_INQUIRIES } = require("../controllers/inquiryController");

const seedDatabase = async () => {
  console.log("🌱 [Seed] Initiating Soovarna Jewels Atelier Database Seed...");
  await connectDB();

  try {
    // 1. Seed Admin User
    const adminEmail = process.env.ADMIN_EMAIL || "admin@soovarnajewels.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "SoovarnaAdmin2026!";

    await User.deleteMany({ email: adminEmail });
    const adminUser = await User.create({
      name: "Soovarna Atelier Director",
      email: adminEmail,
      password: adminPassword,
      role: "admin",
      phone: "+91 96384 70305",
    });
    console.log(`✅ [Seed] Admin User Created: ${adminUser.email}`);

    // 2. Seed Products
    await Product.deleteMany({});
    const createdProducts = await Product.insertMany(INITIAL_PRODUCTS);
    console.log(`✅ [Seed] ${createdProducts.length} Fine Jewelry Products Seeded.`);

    // 3. Seed Site Visual Banners
    await Banner.deleteMany({});
    const banner = await Banner.create({
      key: "default_site_visuals",
      ...DEFAULT_BANNER_DATA,
    });
    console.log(`✅ [Seed] Site Visuals & Banner Configuration Seeded.`);

    // 4. Seed Media Assets
    await Media.deleteMany({});
    const media = await Media.insertMany(INITIAL_MEDIA_DATA);
    console.log(`✅ [Seed] ${media.length} Media Library Photography Assets Seeded.`);

    // 5. Seed Orders
    await Order.deleteMany({});
    const orders = await Order.insertMany(INITIAL_ORDERS);
    console.log(`✅ [Seed] ${orders.length} Sample Production Orders Seeded.`);

    // 6. Seed Inquiries
    await Inquiry.deleteMany({});
    const inqs = await Inquiry.insertMany(INITIAL_INQUIRIES);
    console.log(`✅ [Seed] ${inqs.length} Concierge Bespoke Inquiries Seeded.`);

    console.log("💎 [Seed] All Soovarna Luxury Assets Seeded Successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ [Seed] Error populating database:", error);
    process.exit(1);
  }
};

if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
