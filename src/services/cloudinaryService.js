const cloudinary = require("../config/cloudinary");
const stream = require("stream");

/**
 * Upload buffer to Cloudinary using upload_stream
 * @param {Buffer} fileBuffer
 * @param {Object} options - folder, public_id, transformation, etc.
 * @returns {Promise<Object>} Cloudinary result
 */
const uploadBufferToCloudinary = (fileBuffer, options = {}) => {
  return new Promise((resolve, reject) => {
    // If cloudinary credentials are not configured or are demo keys, create a graceful simulated response if upload fails
    const defaultOptions = {
      folder: "soovarna_jewels",
      resource_type: "auto",
      allowed_formats: ["jpg", "jpeg", "png", "webp", "gif", "mp4"],
      transformation: [{ quality: "auto:good" }, { fetch_format: "auto" }],
      ...options,
    };

    const uploadStream = cloudinary.uploader.upload_stream(defaultOptions, (error, result) => {
      if (error) {
        // If Cloudinary credentials were fake or demo, return safe mock so backend doesn't crash in local test
        if (
          process.env.CLOUDINARY_CLOUD_NAME === "your_cloudinary_cloud_name" ||
          process.env.CLOUDINARY_API_KEY === "your_cloudinary_api_key" ||
          !process.env.CLOUDINARY_CLOUD_NAME
        ) {
          console.warn("⚠️ Cloudinary credentials not configured. Returning fallback image object.");
          return resolve({
            secure_url: "/editorial_left.jpg",
            public_id: `mock_${Date.now()}`,
            bytes: fileBuffer ? fileBuffer.length : 1024,
            format: "jpg",
            width: 1600,
            height: 1600,
          });
        }
        return reject(error);
      }
      resolve(result);
    });

    if (fileBuffer) {
      const stream = require("stream");
      const bufferStream = new stream.PassThrough();
      bufferStream.end(fileBuffer);
      bufferStream.pipe(uploadStream);
    } else {
      reject(new Error("File buffer is empty"));
    }
  });
};

/**
 * Delete asset from Cloudinary by public ID
 */
const deleteCloudinaryAsset = async (publicId) => {
  try {
    if (!publicId || publicId.startsWith("mock_")) return { result: "ok" };
    return await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error("Cloudinary delete error:", error);
    throw error;
  }
};

module.exports = {
  uploadBufferToCloudinary,
  deleteCloudinaryAsset,
};
