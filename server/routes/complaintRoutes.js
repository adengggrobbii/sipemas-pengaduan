const express = require("express");
const Complaint = require("../models/Complaint");
const { protectUser, protectAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

// GET /api/complaints — Ambil semua pengaduan (publik, tanpa login)
router.get("/", async (req, res) => {
  try {
    const { status, category, urgency, search } = req.query;
    const filter = {};
    if (status && status !== "Semua") filter.status = status;
    if (category && category !== "Semua") filter.category = category;
    if (urgency && urgency !== "Semua") filter.urgency = urgency;
    if (search) filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { location: { $regex: search, $options: "i" } },
      { ticketId: { $regex: search, $options: "i" } },
    ];

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil data.", error: err.message });
  }
});

// GET /api/complaints/:ticketId — Detail satu pengaduan
router.get("/:ticketId", async (req, res) => {
  try {
    const complaint = await Complaint.findOne({ ticketId: req.params.ticketId });
    if (!complaint) return res.status(404).json({ message: "Pengaduan tidak ditemukan." });
    res.json(complaint);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil data.", error: err.message });
  }
});

// POST /api/complaints — Buat pengaduan baru (butuh login user)
router.post("/", protectUser, async (req, res) => {
  try {
    const { title, category, urgency, location, description, isAnonymous, image } = req.body;
    if (!title || !category || !location || !description) {
      return res.status(400).json({ message: "Harap lengkapi semua kolom wajib." });
    }
    const complaint = await Complaint.create({
      title, category, urgency, location, description,
      reporter: isAnonymous ? "Anonim" : req.user.name,
      reporterUser: isAnonymous ? null : req.user.id,
      isAnonymous: !!isAnonymous,
      image: image || null,
    });
    res.status(201).json({ message: "Pengaduan berhasil dikirim!", complaint });
  } catch (err) {
    res.status(500).json({ message: "Gagal menyimpan pengaduan.", error: err.message });
  }
});

// PATCH /api/complaints/:ticketId — Update status + tanggapan (khusus admin)
router.patch("/:ticketId", protectAdmin, async (req, res) => {
  try {
    const { status, response } = req.body;
    const update = {};
    if (status) update.status = status;
    if (response) {
      update.response = response;
      update.respondedBy = req.admin.name + " (" + req.admin.department + ")";
      update.respondedDate = new Date().toISOString().split("T")[0];
    }
    const complaint = await Complaint.findOneAndUpdate(
      { ticketId: req.params.ticketId },
      update,
      { new: true }
    );
    if (!complaint) return res.status(404).json({ message: "Pengaduan tidak ditemukan." });
    res.json({ message: "Pengaduan berhasil diperbarui.", complaint });
  } catch (err) {
    res.status(500).json({ message: "Gagal memperbarui.", error: err.message });
  }
});

// DELETE /api/complaints/:ticketId — Hapus pengaduan (khusus admin role:"admin")
router.delete("/:ticketId", protectAdmin, async (req, res) => {
  try {
    if (req.admin.role !== "admin") return res.status(403).json({ message: "Hanya admin yang dapat menghapus laporan." });
    const deleted = await Complaint.findOneAndDelete({ ticketId: req.params.ticketId });
    if (!deleted) return res.status(404).json({ message: "Pengaduan tidak ditemukan." });
    res.json({ message: "Pengaduan berhasil dihapus." });
  } catch (err) {
    res.status(500).json({ message: "Gagal menghapus.", error: err.message });
  }
});

module.exports = router;
