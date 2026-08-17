const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const {
  getAllMedia,
  uploadMediaAsset,
  createMediaUrlAsset,
  deleteMediaAsset,
} = require("../controllers/mediaController");

router.route("/")
  .get(getAllMedia)
  .post(createMediaUrlAsset);

// Multer upload endpoint with Cloudinary processing
router.post("/upload", upload.single("file"), uploadMediaAsset);

router.delete("/:id", deleteMediaAsset);

module.exports = router;
