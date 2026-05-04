/**
 * Seed script — populates the database with sample cryptocurrencies.
 * Run once with: node seed.js
 */

const mongoose = require("mongoose");
const Crypto = require("./models/Crypto.model");
require("dotenv").config();

const cryptos = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    price: 67450.23,
    image: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
    change24h: 2.34,
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    price: 3521.87,
    image: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
    change24h: -1.12,
  },
  {
    name: "Solana",
    symbol: "SOL",
    price: 178.42,
    image: "https://assets.coingecko.com/coins/images/4128/large/solana.png",
    change24h: 5.67,
  },
  {
    name: "BNB",
    symbol: "BNB",
    price: 608.91,
    image: "https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png",
    change24h: 0.88,
  },
  {
    name: "XRP",
    symbol: "XRP",
    price: 0.6123,
    image: "https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png",
    change24h: -0.45,
  },
  {
    name: "Cardano",
    symbol: "ADA",
    price: 0.4521,
    image: "https://assets.coingecko.com/coins/images/975/large/cardano.png",
    change24h: 3.21,
  },
  {
    name: "Dogecoin",
    symbol: "DOGE",
    price: 0.1634,
    image: "https://assets.coingecko.com/coins/images/5/large/dogecoin.png",
    change24h: 7.89,
  },
  {
    name: "Polygon",
    symbol: "MATIC",
    price: 0.8932,
    image: "https://assets.coingecko.com/coins/images/4713/large/matic-token-icon.png",
    change24h: -2.11,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    await Crypto.deleteMany(); // clear existing data
    await Crypto.insertMany(cryptos);

    console.log(`🌱 Seeded ${cryptos.length} cryptocurrencies`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err.message);
    process.exit(1);
  }
};

seedDB();
