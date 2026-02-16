const express = require("express");
const { registerUser, loginUser } = require("../controllers/authController");

const router = express.Router();

// Test route to confirm auth route working
router.get("/", (req, res) => {
  res.json({ message: "Auth route working" });
});

// Register route
router.post("/register", registerUser);

// Login route
router.post("/login", loginUser);

module.exports = router;
