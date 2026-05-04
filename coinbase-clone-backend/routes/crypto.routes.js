const express = require("express");
const router = express.Router();
const {
  getAllCryptos,
  getTopGainers,
  getNewListings,
  getCryptoById,
  addCrypto,
} = require("../controllers/crypto.controller");

// NOTE: specific routes (/gainers, /new) must come BEFORE the /:id param route
// to avoid Express treating "gainers" as an ID.

// GET /crypto
router.get("/", getAllCryptos);

// GET /crypto/gainers
router.get("/gainers", getTopGainers);

// GET /crypto/new
router.get("/new", getNewListings);

// GET /crypto/:id
router.get("/:id", getCryptoById);

// POST /crypto
router.post("/", addCrypto);

module.exports = router;
