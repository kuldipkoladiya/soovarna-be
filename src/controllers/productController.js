const Product = require("../models/Product");
const { isDbReady } = require("../config/db");

const INITIAL_PRODUCTS = [
  // --- SOLID GOLD CREATIONS ---
  {
    customId: "sculptural-diamond-ring",
    name: "Sculptural Diamond Ring",
    category: "Rings",
    materialCategory: "gold",
    price: 72000,
    rating: 4.9,
    reviewsCount: 18,
    images: [
      "/product-ring.png",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80",
    ],
    metals: ["18K Yellow Gold", "18K Rose Gold", "Platinum"],
    carats: ["1.5ct", "2.0ct"],
    description:
      "An architectural expression of modern love, featuring a brilliant-cut lab diamond in a semi-bezel solid gold setting.",
    specs: {
      Metal: "18K Solid Gold / Platinum",
      Setting: "Architectural Semi-Bezel",
      Stone: "Lab-Grown Diamond",
      Hallmark: "BIS 750 Hallmarked Gold",
    },
    featured: true,
  },
  {
    customId: "solaris-gold-cuff",
    name: "Solaris 18K Solid Gold Cuff",
    category: "Bracelets",
    materialCategory: "gold",
    price: 98000,
    rating: 5.0,
    reviewsCount: 14,
    images: [
      "/editorial_left.jpg",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
    ],
    metals: ["18K Yellow Gold", "18K Rose Gold"],
    carats: ["N/A"],
    description:
      "Hand-forged inside our Surat atelier with 100% certified recycled solid gold, polished to a fluid mirror finish.",
    specs: {
      Metal: "18K Solid Gold (BIS Hallmarked)",
      Width: "6.5mm",
      Weight: "14.2 grams",
      Finish: "High Mirror Luster",
    },
    featured: true,
  },
  {
    customId: "sculpted-gold-band",
    name: "Sculpted Gold Band",
    category: "Rings",
    materialCategory: "gold",
    price: 24900,
    rating: 4.8,
    reviewsCount: 15,
    images: [
      "/product-ring.png",
      "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&auto=format&fit=crop&q=80",
    ],
    metals: ["18K Yellow Gold", "18K Rose Gold", "Platinum"],
    carats: ["N/A"],
    description:
      "Minimalist, organic luxury. A solid precious metal ring featuring high-polished fluid curves.",
    specs: {
      Metal: "18K Solid Gold / Platinum",
      Width: "4mm",
      Purity: "75.0% Pure Gold",
    },
    featured: false,
  },
  {
    customId: "aureus-gold-chain",
    name: "Aureus 18K Solid Gold Chain",
    category: "Necklaces",
    materialCategory: "gold",
    price: 64500,
    rating: 4.9,
    reviewsCount: 17,
    images: [
      "/product-necklace.png",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
    ],
    metals: ["18K Yellow Gold"],
    carats: ["N/A"],
    description:
      "Classic interlocking link chain engineered in solid 18K gold for enduring everyday refinement.",
    specs: {
      Metal: "18K Solid Yellow Gold",
      Length: "18-20 inches",
      Clasp: "Handcrafted Lobster Clasp",
    },
    featured: true,
  },

  // --- 925 STERLING SILVER ---
  {
    customId: "luna-silver-tennis-bracelet",
    name: "Luna 925 Silver Tennis Bracelet",
    category: "Bracelets",
    materialCategory: "silver",
    price: 28500,
    rating: 4.9,
    reviewsCount: 26,
    images: [
      "/product-bracelet.png",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
    ],
    metals: ["925 Sterling Silver"],
    carats: ["4.0ctw", "6.0ctw"],
    description:
      "Precision-set lab diamonds in genuine 925 Sterling Silver with anti-tarnish rhodium plating.",
    specs: {
      Metal: "925 Sterling Silver",
      Plating: "Triple Platinum Rhodium",
      Length: "7.0 inches",
    },
    featured: true,
  },
  {
    customId: "aurora-silver-pendant",
    name: "Aurora 925 Silver Diamond Pendant",
    category: "Necklaces",
    materialCategory: "silver",
    price: 16900,
    rating: 4.8,
    reviewsCount: 19,
    images: [
      "/necklace_product.jpg",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
    ],
    metals: ["925 Sterling Silver"],
    carats: ["1.0ct"],
    description:
      "A floating lab diamond solitaire encased in a sterling silver bezel with an Italian box chain.",
    specs: {
      Metal: "925 Sterling Silver",
      Stone: "Lab Diamond (VVS1 EF)",
      Chain: "18-inch Diamond Cut Box",
    },
    featured: false,
  },

  // --- DIE IMITATION / POLKI ---
  {
    customId: "maharani-die-polki-choker",
    name: "Maharani Die-Cast Polki Choker",
    category: "Necklaces",
    materialCategory: "imitation",
    price: 18500,
    rating: 4.9,
    reviewsCount: 31,
    images: [
      "/001.jpg",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
    ],
    metals: ["Die-Cast Brass 24K Micron", "Antique Gold Micron"],
    carats: ["N/A"],
    description:
      "Heritage Rajasthani bridal choker made from precision die-cast brass moulds with uncut Polki stones.",
    specs: {
      Base: "Heavy Die Brass Alloy",
      Plating: "24K Micron Gold + Lacquer",
      Stones: "High Index Uncut Polki",
    },
    featured: true,
  },
  {
    customId: "nawabi-die-emerald-jhumkas",
    name: "Nawabi Die-Cast Emerald Jhumkas",
    category: "Earrings",
    materialCategory: "imitation",
    price: 8900,
    rating: 5.0,
    reviewsCount: 22,
    images: [
      "/earrings_product.jpg",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
    ],
    metals: ["22K Gold Tone"],
    carats: ["N/A"],
    description:
      "Tiered royal jhumkas finished with hydro emerald drops and freshwater imitation pearls.",
    specs: {
      Craft: "Die Casted & Micro-Set",
      Plating: "22K Gold Polish",
      Drop: "Hydro Russian Emeralds",
    },
    featured: false,
  },
];

let inMemoryProducts = INITIAL_PRODUCTS.map((p) => ({
  ...p,
  id: p.customId,
  _id: p.customId,
}));

// @desc    Get all products with filtering, search, sorting
// @route   GET /api/products
// @access  Public
const getAllProducts = async (req, res) => {
  try {
    const { category, materialCategory, search, featured, sort, minPrice, maxPrice } = req.query;

    let query = {};

    if (category && category !== "all") {
      query.category = new RegExp(`^${category}$`, "i");
    }

    if (materialCategory && materialCategory !== "all") {
      query.materialCategory = materialCategory.toLowerCase();
    }

    if (featured === "true") {
      query.featured = true;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    let products = [];
    if (isDbReady()) {
      try {
        let q = Product.find(query);
        if (sort === "price-asc") q = q.sort({ price: 1 });
        else if (sort === "price-desc") q = q.sort({ price: -1 });
        else if (sort === "rating") q = q.sort({ rating: -1 });
        else q = q.sort({ createdAt: -1 });

        products = await q.exec();
      } catch (e) {
        console.warn("DB query error in getAllProducts:", e.message);
      }
    }

    if (!products || products.length === 0) {
      let filtered = [...inMemoryProducts];

      if (category && category !== "all") {
        filtered = filtered.filter((p) => p.category.toLowerCase() === category.toLowerCase());
      }
      if (materialCategory && materialCategory !== "all") {
        filtered = filtered.filter((p) => p.materialCategory.toLowerCase() === materialCategory.toLowerCase());
      }
      if (featured === "true") {
        filtered = filtered.filter((p) => p.featured);
      }
      if (search) {
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.description.toLowerCase().includes(search.toLowerCase())
        );
      }
      if (minPrice) filtered = filtered.filter((p) => p.price >= Number(minPrice));
      if (maxPrice) filtered = filtered.filter((p) => p.price <= Number(maxPrice));

      if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
      else if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);

      return res.json({
        success: true,
        count: filtered.length,
        data: filtered,
      });
    }

    res.json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get product by ID or Slug
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    let product = null;
    try {
      product = await Product.findOne({ $or: [{ customId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] });
    } catch (e) {
      console.warn("DB lookup error:", e.message);
    }

    if (!product) {
      product = inMemoryProducts.find((p) => p.id === id || p.customId === id || p._id === id);
    }

    if (!product) {
      return res.status(404).json({ success: false, message: "Jewelry piece not found in catalog." });
    }

    res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
  try {
    const { name, category, materialCategory, price, description, images, metals, carats, specs, featured } = req.body;

    if (!name || !category || !materialCategory || !price) {
      return res.status(400).json({ success: false, message: "Name, category, material, and price are required." });
    }

    const customId = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString().slice(-4);

    const newProductData = {
      customId,
      id: customId,
      name,
      category,
      materialCategory: materialCategory.toLowerCase(),
      price: Number(price),
      rating: 5.0,
      reviewsCount: 1,
      description: description || "Exquisite luxury jewelry hand-crafted at Soovarna atelier.",
      images: images && images.length ? images : ["/editorial_left.jpg"],
      metals: metals || ["18K Yellow Gold"],
      carats: carats || ["N/A"],
      specs: specs || {},
      featured: Boolean(featured),
    };

    inMemoryProducts.unshift(newProductData);

    let saved = null;
    try {
      saved = await Product.create(newProductData);
    } catch (e) {
      console.warn("DB offline in createProduct:", e.message);
    }

    res.status(201).json({
      success: true,
      message: "Jewelry creation successfully added to collection.",
      data: saved || newProductData,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const index = inMemoryProducts.findIndex((p) => p.id === id || p.customId === id || p._id === id);
    if (index !== -1) {
      inMemoryProducts[index] = { ...inMemoryProducts[index], ...updates };
    }

    let updated = null;
    try {
      updated = await Product.findOneAndUpdate(
        { $or: [{ customId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] },
        { $set: updates },
        { new: true }
      );
    } catch (e) {
      console.warn("DB offline in updateProduct:", e.message);
    }

    res.json({
      success: true,
      message: "Product details updated successfully.",
      data: updated || (index !== -1 ? inMemoryProducts[index] : updates),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    inMemoryProducts = inMemoryProducts.filter((p) => p.id !== id && p.customId !== id && p._id !== id);

    try {
      await Product.findOneAndDelete({
        $or: [{ customId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }],
      });
    } catch (e) {
      console.warn("DB offline in deleteProduct:", e.message);
    }

    res.json({
      success: true,
      message: "Product retired from atelier collection.",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  INITIAL_PRODUCTS,
};
