const multer = require("multer");

// Use memory storage so we can stream files directly into Cloudinary without temporary disk footprint
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/") || file.mimetype.startsWith("video/")) {
    cb(null, true);
  } else {
    cb(new Error("Unsupported file format! Please upload an image or video."), false);
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 20 * 1024 * 1024, // 20 MB max file size for luxury high-res jewelry media
  },
  fileFilter: fileFilter,
});

module.exports = upload;
