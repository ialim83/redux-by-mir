const mongoose = require("mongoose");
// const validator = require("validator");

// schema design
const productSchema = mongoose.Schema(
  {
    model: {
      type: String,
      trim: true,
      unique: [true, "name must be unique"],
      minLength: [3, "name must be at least 3 characters"],
      maxLength: [100, "name is too large"],
    },
    image: {
      type: [String],
    },
    status: {
      type: Boolean,
      default: false,
    },
    keyFeature: {
      type: [String],
    },
    price: {
      type: Number,
      min: [0, "price can't be negative"],
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
    },
  },
  {
    timestamps: true,
  }
);

//SCHEMA > MODEL > QUERY
const Product = mongoose.model("Product", productSchema);

module.exports = Product;
