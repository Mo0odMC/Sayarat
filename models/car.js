const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
  brand: String,
  model: String,
  price: Number,
  year: Number,
  vin:String,
  color: String,
  mileage: Number,
  transmission:String,
  condition: String,
  image: String,
});

const Car = mongoose.model("Car", carSchema);

module.exports = Car;
