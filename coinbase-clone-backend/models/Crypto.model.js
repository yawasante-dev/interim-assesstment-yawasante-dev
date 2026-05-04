const mongoose = require("mongoose");

const cryptoSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Crypto name is required"],
      trim: true,
    },
    symbol: {
      type: String,
      required: [true, "Symbol is required"],
      uppercase: true,
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    image: {
      type: String,
      required: [true, "Image URL is required"],
    },
    change24h: {
      type: Number,
      required: [true, "24h change is required"],
      // e.g. +2.5 or -1.3
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Crypto", cryptoSchema);
