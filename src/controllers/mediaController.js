const Media = require("../models/Media");
const { uploadBufferToCloudinary, deleteCloudinaryAsset } = require("../services/cloudinaryService");

const INITIAL_MEDIA_DATA = [
  {
    id: "med-1",
    title: "The Beauty of Simplicity Lookbook",
    category: "Lookbook",
    url: "/THE BEAUTY OF SIMPLICITY.jpg",
    size: "1.4 MB",
    dimensions: "2400 x 1400",
  },
  {
    id: "med-2",
    title: "Solid Gold Atelier Showcase",
    category: "Solid Gold",
    url: "/editorial_left.jpg",
    size: "820 KB",
    dimensions: "1600 x 1600",
  },
  {
    id: "med-3",
    title: "925 Sterling Silver Drops",
    category: "925 Silver",
    url: "/earrings_product.jpg",
    size: "650 KB",
    dimensions: "1200 x 1200",
  },
  {
    id: "med-4",
    title: "Die-Cast Bridal Polki Suite",
    category: "Die Imitation",
    url: "/001.jpg",
    size: "940 KB",
    dimensions: "1400 x 1400",
  },
  {
    id: "med-5",
    title: "Surat Bench Diamond Ring",
    category: "Solid Gold",
    url: "/product-ring.png",
    size: "420 KB",
    dimensions: "1000 x 1000",
  },
  {
    id: "med-6",
    title: "Celeste Tennis Diamond Stream",
    category: "Solid Gold",
    url: "/product-bracelet.png",
    size: "480 KB",
    dimensions: "1000 x 1000",
  },
];

let inMemoryMedia = [...INITIAL_MEDIA_DATA];

// @desc    Get all media vault assets
// @route   GET /api/media
// @access  Public / Admin
const getAllMedia = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category && category !== "all") {
      query.category = category;
    }

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    let mediaAssets = [];
    try {
      mediaAssets = await Media.find(query).sort({ createdAt: -1 });
    } catch (e) {
      console.warn("DB offline in getAllMedia:", e.message);
    }

    if (!mediaAssets || mediaAssets.length === 0) {
      let filtered = inMemoryMedia;
      if (category && category !== "all") {
        filtered = filtered.filter((m) => m.category.toLowerCase() === category.toLowerCase());
      }
      if (search) {
        filtered = filtered.filter((m) => m.title.toLowerCase().includes(search.toLowerCase()));
      }
      return res.json({ success: true, count: filtered.length, data: filtered });
    }

    res.json({
      success: true,
      count: mediaAssets.length,
      data: mediaAssets,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Upload new image/video asset to Cloudinary
// @route   POST /api/media/upload
// @access  Private/Admin
const uploadMediaAsset = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "Please provide a valid file to upload." });
    }

    const { title, category, folder } = req.body;
    const uploadCategory = category || "General";
    const uploadFolder = folder || `soovarna_jewels/${uploadCategory.toLowerCase().replace(/\s+/g, "_")}`;

    // Upload to Cloudinary via memory stream buffer
    const cloudinaryResult = await uploadBufferToCloudinary(req.file.buffer, {
      folder: uploadFolder,
    });

    const formatBytes = (bytes) => {
      if (bytes === 0) return "0 Bytes";
      const k = 1024;
      const sizes = ["Bytes", "KB", "MB", "GB"];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
    };

    const mediaDocData = {
      id: `med-${Date.now()}`,
      title: title || req.file.originalname.replace(/\.[^/.]+$/, ""),
      category: uploadCategory,
      url: cloudinaryResult.secure_url || cloudinaryResult.url,
      publicId: cloudinaryResult.public_id,
      format: cloudinaryResult.format || req.file.mimetype.split("/")[1] || "jpg",
      size: formatBytes(cloudinaryResult.bytes || req.file.size),
      dimensions: `${cloudinaryResult.width || 1600} x ${cloudinaryResult.height || 1600}`,
      bytes: cloudinaryResult.bytes || req.file.size,
    };

    inMemoryMedia.unshift(mediaDocData);

    let savedAsset = null;
    try {
      savedAsset = await Media.create(mediaDocData);
    } catch (e) {
      console.warn("DB offline in uploadMediaAsset:", e.message);
    }

    res.status(201).json({
      success: true,
      message: "Media asset uploaded to Cloudinary successfully!",
      data: savedAsset || mediaDocData,
    });
  } catch (error) {
    console.error("Upload Media Error:", error);
    res.status(500).json({ success: false, message: error.message || "Failed to upload asset to Cloudinary." });
  }
};

// @desc    Add external media asset URL
// @route   POST /api/media
// @access  Private/Admin
const createMediaUrlAsset = async (req, res) => {
  try {
    const { title, url, category, dimensions, size } = req.body;

    if (!title || !url) {
      return res.status(400).json({ success: false, message: "Title and URL are required." });
    }

    const newAsset = {
      id: `med-${Date.now()}`,
      title,
      url,
      category: category || "Solid Gold",
      dimensions: dimensions || "1600 x 1600",
      size: size || "800 KB",
    };

    inMemoryMedia.unshift(newAsset);

    let saved = null;
    try {
      saved = await Media.create(newAsset);
    } catch (e) {
      console.warn("DB offline in createMediaUrlAsset:", e.message);
    }

    res.status(201).json({
      success: true,
      data: saved || newAsset,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete media asset
// @route   DELETE /api/media/:id
// @access  Private/Admin
const deleteMediaAsset = async (req, res) => {
  try {
    const { id } = req.params;

    inMemoryMedia = inMemoryMedia.filter((m) => m.id !== id && m._id?.toString() !== id);

    try {
      const asset = await Media.findById(id);
      if (asset && asset.publicId) {
        await deleteCloudinaryAsset(asset.publicId);
        await asset.deleteOne();
      } else if (asset) {
        await asset.deleteOne();
      }
    } catch (e) {
      console.warn("DB offline in deleteMediaAsset:", e.message);
    }

    res.json({
      success: true,
      message: "Media asset deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllMedia,
  uploadMediaAsset,
  createMediaUrlAsset,
  deleteMediaAsset,
  INITIAL_MEDIA_DATA,
};
