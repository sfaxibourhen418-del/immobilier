const mongoose = require("mongoose");
const rentalSchema = new mongoose.Schema({
  durationType: {type: String,enum: ["DAILY", "WEEKLY", "MONTHLY"],required: true},
  property: {type: mongoose.Schema.Types.ObjectId,ref: "Property"}
});
module.exports = mongoose.model("Rental", rentalSchema);