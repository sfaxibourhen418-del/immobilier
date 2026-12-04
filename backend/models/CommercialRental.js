const mongoose = require("mongoose");

const commercialRentalSchema = new mongoose.Schema({
  rental: {type: mongoose.Schema.Types.ObjectId,
    ref: "Rental",required: true
  },

  paymentFrequency: {type: String,enum: ["MONTHLY", "QUARTERLY", "SEMIANNUALLY"]},
  paymentTiming: {type: String,enum: ["BEFORE", "AFTER"]},
  includesBusinessAssets: {type: Boolean,default: false},
  includesWallsOnly: {type: Boolean,default: false}
});
module.exports = mongoose.model(
  "CommercialRental",
  commercialRentalSchema
);