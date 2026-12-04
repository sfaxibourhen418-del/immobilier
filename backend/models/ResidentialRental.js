const mongoose = require("mongoose");
const residentialRentalSchema = new mongoose.Schema({
  rental: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Rental",
    required: true
  },
  isFurnished: {
    type: Boolean,
    default: false
  }
});
module.exports = mongoose.model(
  "ResidentialRental",
  residentialRentalSchema
);