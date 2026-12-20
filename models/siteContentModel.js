const mongoose = require("mongoose");

// One document (key "main") that stores every editable text/list of the
// public home page: hero, roles, stats, about, tech list, socials, etc.
const siteContentSchema = mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: "main" },
    data: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false }
);

module.exports = mongoose.model("SiteContent", siteContentSchema);
