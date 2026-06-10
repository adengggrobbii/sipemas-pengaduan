const mongoose = require("mongoose");

const newsSchema = new mongoose.Schema({
  title:    { type: String, required: true, trim: true },
  summary:  { type: String, required: true },
  content:  { type: String, required: true },
  category: { type: String, required: true, enum: ["Kesehatan", "Ekonomi", "Bencana", "Pemerintahan", "Pendidikan", "Infrastruktur", "Sosial", "Lainnya"] },
  source:   { type: String, default: "Redaksi SIPEMAS" },
  image:    { type: String, default: null },  // base64 or URL
  author:   { type: String, default: "Admin SIPEMAS" },
  isFeatured: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("News", newsSchema);
