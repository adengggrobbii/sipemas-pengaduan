const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const newsRoutes = require("./routes/newsRoutes");

const app = express();

// Middleware (Izinkan CORS dinamis)
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/news", newsRoutes);

// Health check
app.get("/api/health", (_, res) => res.json({ status: "ok", time: new Date().toISOString() }));

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB terhubung");
    if (process.env.NODE_ENV !== "production") {
      app.listen(PORT, () => console.log(`🚀 Server berjalan di http://localhost:${PORT}`));
    }
  })
  .catch((err) => {
    console.error("❌ Gagal koneksi MongoDB:", err.message);
  });

module.exports = app;
