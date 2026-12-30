const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
  {
    car: { type: mongoose.Schema.Types.ObjectId, ref: "Car", required: true },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    appointmentDate: { type: Date, required: true },
    status: {
      type: String,
      required: true,
      default: "Pending",
      enum: ["Pending", "Approved", "Rejected", "Cancelled", "Completed"],
    },
  },
  { timestamps: true },
);
//turn the schema to a reusable schema
const Reservation = mongoose.model("Reservation", reservationSchema);

module.exports = Reservation;
