const mongoose = require("mongoose");
const paymentSchema = new mongoose.Schema({
  reservation: {type: mongoose.Schema.Types.ObjectId,ref: "Reservation",required: true},
  amount: {type: Number, required: true},
  paymentDate: {type: Date,default: Date.now},
  paymentStatus: {type: String,enum: ["pending", "paid", "failed"],default: "pending"}
});
module.exports = mongoose.model("Payment", paymentSchema);