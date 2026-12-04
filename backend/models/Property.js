const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  type: {
    type: String,
    enum: ["appartement", "maison", "villa"],
    required: true
  },

  location: {
    type: String,
    required: true
  },

  photos: [String],

  pricePerDay: Number,
  pricePerWeek: Number,
  pricePerMonth: Number,

  model3DUrl: String,

  isAvailable: {
    type: Boolean,
    default: true
  },

  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
});

module.exports = mongoose.model("Property", propertySchema);