const express = require("express");
const router = express.Router();
const { register, login, logout } = require("../controllers/auth.controller");
const { protect } = require("../middleware/auth.middleware");

// POST /auth/register
router.post("/register", register);

// POST /auth/login
router.post("/login", login);

// POST /auth/logout  (protected so only logged-in users can call it)
router.post("/logout", protect, logout);

module.exports = router;
