const mongoose = require("mongoose");

function generateTicketId() {
  const now = new Date();
  const ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}`;
  const rand = String(Math.floor(Math.random() * 9000) + 1000);
  return `PGD-${ym}-${rand}`;
}

const complaintSchema = new mongoose.Schema(
  {
    ticketId:      { type: String, unique: true, default: generateTicketId },
    title:         { type: String, required: true, trim: true },
    category:      { type: String, required: true, enum: ["Infrastruktur", "Kebersihan", "Keamanan", "Kesehatan", "Pendidikan", "Fasilitas Publik", "Lainnya"] },
    urgency:       { type: String, required: true, enum: ["Tinggi", "Sedang", "Rendah"], default: "Sedang" },
    status:        { type: String, enum: ["Diajukan", "Diproses", "Selesai", "Ditolak"], default: "Diajukan" },
    location:      { type: String, required: true, trim: true },
    description:   { type: String, required: true },
    reporter:      { type: String, default: "Anonim" },         // nama tampil (bisa Anonim)
    reporterUser:  { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    isAnonymous:   { type: Boolean, default: false },
    image:         { type: String, default: null },             // base64 atau URL
    response:      { type: String, default: null },
    respondedBy:   { type: String, default: null },
    respondedDate: { type: String, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Complaint", complaintSchema);
