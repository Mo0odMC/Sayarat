const mongoose = require("mongoose");

const carSchema = new mongoose.Schema(
  {
    brand: { type: String, trim: true, required: true },
    model: { type: String, trim: true, required: true },
    year: {
      type: Number,
      min: 1886,
      required: true,
      validate: Number.isInteger,
    },
    price: { type: Number, min: 0, required: true },
    mileage: { type: Number, min: 0, required: true },
    color: { type: String, trim: true, required: true },
    vin: {
      type: String,
      trim: true,
      uppercase: true,
      required: true,
      unique: true,
    },
    transmission: {
      type: String,
      lowercase: true,
      enum: ["automatic", "manual", "electric"],
      required: true,
    },
    condition: {
      type: String,
      lowercase: true,
      enum: ["new", "used"],
      required: true,
    },
    image: { type: String, trim: true },
    status: {
      type: String,
      enum: ["Available", "Reserved", "Sold"],
      default: "Available",
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Car", carSchema);
