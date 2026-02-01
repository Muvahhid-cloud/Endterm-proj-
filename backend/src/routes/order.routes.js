const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const ctrl = require("../controllers/order.controller");

// USER ORDERS ONLY
router.get("/my", auth, ctrl.getMyOrders);
router.post("/", auth, ctrl.createOrder);
router.delete("/:id", auth, ctrl.deleteMyOrder);

module.exports = router;
