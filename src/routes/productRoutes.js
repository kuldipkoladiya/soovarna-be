const express = require("express");
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const { protect, requireAdmin } = require("../middlewares/auth");

router.route("/")
  .get(getAllProducts)
  .post(createProduct); // Open in local dev or can be protected

router.route("/:id")
  .get(getProductById)
  .put(updateProduct)
  .delete(deleteProduct);

module.exports = router;
