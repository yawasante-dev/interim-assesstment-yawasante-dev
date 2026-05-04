const Crypto = require("../models/Crypto.model");

// @desc    Get all cryptocurrencies
// @route   GET /crypto
// @access  Public
const getAllCryptos = async (req, res) => {
  try {
    const cryptos = await Crypto.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: cryptos.length, data: cryptos });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get top gainers (sorted by 24h change, highest first)
// @route   GET /crypto/gainers
// @access  Public
const getTopGainers = async (req, res) => {
  try {
    const gainers = await Crypto.find({ change24h: { $gt: 0 } }).sort({
      change24h: -1,
    });
    res.status(200).json({ success: true, count: gainers.length, data: gainers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get new listings (sorted by creation date, newest first)
// @route   GET /crypto/new
// @access  Public
const getNewListings = async (req, res) => {
  try {
    const newListings = await Crypto.find().sort({ createdAt: -1 }).limit(20);
    res
      .status(200)
      .json({ success: true, count: newListings.length, data: newListings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get single cryptocurrency by ID
// @route   GET /crypto/:id
// @access  Public
const getCryptoById = async (req, res) => {
  try {
    const crypto = await Crypto.findById(req.params.id);
    if (!crypto) {
      return res
        .status(404)
        .json({ success: false, message: "Cryptocurrency not found." });
    }
    res.status(200).json({ success: true, data: crypto });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Add a new cryptocurrency
// @route   POST /crypto
// @access  Public (can be protected if needed)
const addCrypto = async (req, res) => {
  const { name, symbol, price, image, change24h } = req.body;

  if (!name || !symbol || price === undefined || !image || change24h === undefined) {
    return res.status(400).json({
      success: false,
      message: "Please provide name, symbol, price, image, and change24h.",
    });
  }

  try {
    const existingCrypto = await Crypto.findOne({ symbol: symbol.toUpperCase() });
    if (existingCrypto) {
      return res.status(400).json({
        success: false,
        message: `A cryptocurrency with symbol "${symbol.toUpperCase()}" already exists.`,
      });
    }

    const crypto = await Crypto.create({ name, symbol, price, image, change24h });
    res.status(201).json({ success: true, data: crypto });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getAllCryptos,
  getTopGainers,
  getNewListings,
  getCryptoById,
  addCrypto,
};
