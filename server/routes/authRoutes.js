const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

const signToken = (user) =>
  jwt.sign({ id: user._id, name: user.name, email: user.email, role: "user" }, process.env.JWT_SECRET, { expiresIn: "7d" });

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Nama, email, dan password wajib diisi." });
    if (password.length < 6) return res.status(400).json({ message: "Password minimal 6 karakter." });

    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: "Email sudah terdaftar. Silakan login." });

    const user = await User.create({ name, email, password, phone, address });
    const token = signToken(user);

    res.status(201).json({
      message: "Registrasi berhasil!",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ message: "Terjadi kesalahan server.", error: err.message });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email dan password wajib diisi." });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Email tidak terdaftar." });

    const valid = await user.comparePassword(password);
    if (!valid) return res.status(401).json({ message: "Password salah." });

    const token = signToken(user);
    res.json({
      message: "Login berhasil!",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ message: "Terjadi kesalahan server.", error: err.message });
  }
});

module.exports = router;
