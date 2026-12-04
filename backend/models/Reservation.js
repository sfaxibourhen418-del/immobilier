const mongoose = require("mongoose");
const reservationSchema = new mongoose.Schema({customer: {type: mongoose.Schema.Types.ObjectId,ref: "User",required: true},
  property: {type: mongoose.Schema.Types.ObjectId,ref: "Property",required: true},
  startDate: {type: Date,required: true},
  endDate: {type: Date,required: true},
  status: {type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending"}
});
module.exports = mongoose.model("Reservation", reservationSchema);