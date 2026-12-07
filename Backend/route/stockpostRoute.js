const express = require("express");

const authMiddleware = require("../middleware/authmiddleWare");

const {
  stock_post,
  rackWiseSearch,
  stockPost,
  deleteStockPost,
} = require("../controller/stockPostController");

const router = express.Router();

router.get("/my_post", authMiddleware, stock_post);

router.post("/rack-wise-search", authMiddleware, rackWiseSearch);

router.post("/stock-post", authMiddleware, stockPost);

router.delete("/delete/:id", authMiddleware, deleteStockPost);

module.exports = router;
