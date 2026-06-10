const express = require("express");
const News = require("../models/News");
const { protectAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

// GET /api/news — Semua berita (publik)
router.get("/", async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category && category !== "Semua" ? { category } : {};
    const news = await News.find(filter).sort({ createdAt: -1 });
    res.json(news);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil berita.", error: err.message });
  }
});

// GET /api/news/:id — Detail satu berita
router.get("/:id", async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: "Berita tidak ditemukan." });
    res.json(news);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil berita.", error: err.message });
  }
});

// POST /api/news — Tambah berita baru (admin only)
router.post("/", protectAdmin, async (req, res) => {
  try {
    const { title, summary, content, category, source, image, isFeatured } = req.body;
    if (!title || !summary || !content || !category) {
      return res.status(400).json({ message: "Harap lengkapi semua kolom wajib." });
    }
    const news = await News.create({
      title, summary, content, category, source,
      image: image || null,
      isFeatured: !!isFeatured,
      author: req.admin.name,
    });
    res.status(201).json({ message: "Berita berhasil ditambahkan!", news });
  } catch (err) {
    res.status(500).json({ message: "Gagal menyimpan berita.", error: err.message });
  }
});

// PATCH /api/news/:id — Update berita (admin only)
router.patch("/:id", protectAdmin, async (req, res) => {
  try {
    const news = await News.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!news) return res.status(404).json({ message: "Berita tidak ditemukan." });
    res.json({ message: "Berita berhasil diperbarui.", news });
  } catch (err) {
    res.status(500).json({ message: "Gagal memperbarui berita.", error: err.message });
  }
});

// DELETE /api/news/:id — Hapus berita (admin only)
router.delete("/:id", protectAdmin, async (req, res) => {
  try {
    const deleted = await News.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Berita tidak ditemukan." });
    res.json({ message: "Berita berhasil dihapus." });
  } catch (err) {
    res.status(500).json({ message: "Gagal menghapus berita.", error: err.message });
  }
});

module.exports = router;
