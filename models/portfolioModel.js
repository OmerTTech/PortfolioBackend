const mongoose = require("mongoose");

const portfolioSchema = mongoose.Schema({
  title: {
    az: { type: String, required: true },
    en: { type: String, required: true },
  },
  text: {
    az: { type: String, required: true },
    en: { type: String, required: true },
  },
  demoLink: {
    type: String,
    default: "",
  },
  demoLabel: {
    az: { type: String, default: "" },
    en: { type: String, default: "" },
  },
  githubLink: {
    type: String,
    default: "",
  },
  image: {
    type: String,
    default: "",
  },
  order: {
    type: Number,
    default: 0,
  },
  tools: [{
    type: String,
  }],
});

module.exports = mongoose.model("Portfolio", portfolioSchema);