const mongoose = require("mongoose");

const qualfSchema = mongoose.Schema({
  title: {
    az: { type: String, required: true },
    en: { type: String, required: true },
  },
  company: {
    az: { type: String, required: true },
    en: { type: String, required: true },
  },
  years: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  order: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model("Qualf", qualfSchema);