const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validation
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ==========================
// Login
// ==========================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate Input
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and Password are required",
      });
    }

    // Find User
    const user = await User.findOne({
      email: email.trim(),
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    // Compare Password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    // Generate JWT
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    // Success Response
    res.status(200).json({
      message: "Login Successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);

    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
});

// ==========================
// User Dashboard
// ==========================
router.get(
  "/user",
  protect,
  authorize("User", "Manager", "Admin"),
  (req, res) => {
    res.json({
      message: "Welcome User Dashboard",
      user: req.user,
    });
  }
);

// ==========================
// Manager Dashboard
// ==========================
router.get(
  "/manager",
  protect,
  authorize("Manager", "Admin"),
  (req, res) => {
    res.json({
      message: "Welcome Manager Dashboard",
      user: req.user,
    });
  }
);

// ==========================
// Admin Dashboard
// ==========================
router.get(
  "/admin",
  protect,
  authorize("Admin"),
  (req, res) => {
    res.json({
      message: "Welcome Admin Dashboard",
      user: req.user,
    });
  }
);

module.exports = router;