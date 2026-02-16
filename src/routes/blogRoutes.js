const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  createBlog,
  getBlogs,
  updateBlog,
  deleteBlog
} = require("../controllers/blogController");

const router = express.Router();

router.get("/", getBlogs);
router.post("/", protect, createBlog);
router.put("/:id", protect, updateBlog);
router.delete("/:id", protect, deleteBlog);

module.exports = router;
