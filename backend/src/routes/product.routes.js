const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require("../controllers/product.controller");

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

// Public
router.get("/", getProducts);
router.get("/:id", getProductById);

// Admin only
router.post("/", auth, role("admin"), createProduct);
router.put("/:id", auth, role("admin"), updateProduct);
router.delete("/:id", auth, role("admin"), deleteProduct);

module.exports = router;
