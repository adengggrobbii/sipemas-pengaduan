const jwt = require("jsonwebtoken");

// Middleware untuk user (warga)
const protectUser = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Akses ditolak. Silakan login terlebih dahulu." });
  }
  try {
    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "user") return res.status(403).json({ message: "Akses khusus warga." });
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Token tidak valid atau sudah kadaluarsa." });
  }
};

// Middleware untuk admin/petugas
const protectAdmin = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Akses ditolak. Silakan login sebagai petugas." });
  }
  try {
    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "petugas" && decoded.role !== "admin") {
      return res.status(403).json({ message: "Akses khusus petugas/admin." });
    }
    req.admin = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Token tidak valid atau sudah kadaluarsa." });
  }
};

module.exports = { protectUser, protectAdmin };
