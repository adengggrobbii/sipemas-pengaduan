const express = require("express");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Complaint = require("../models/Complaint");
const News = require("../models/News");

const router = express.Router();

const signToken = (admin) =>
  jwt.sign({ id: admin._id, name: admin.name, email: admin.email, department: admin.department, role: admin.role }, process.env.JWT_SECRET, { expiresIn: "1d" });

// POST /api/admin/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email dan password wajib diisi." });

    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(401).json({ message: "Akun petugas tidak ditemukan." });

    const valid = await admin.comparePassword(password);
    if (!valid) return res.status(401).json({ message: "Password salah." });

    const token = signToken(admin);
    res.json({
      message: "Login petugas berhasil!",
      token,
      admin: { id: admin._id, name: admin.name, email: admin.email, department: admin.department, role: admin.role },
    });
  } catch (err) {
    res.status(500).json({ message: "Terjadi kesalahan server.", error: err.message });
  }
});

// GET /api/admin/seed — Buat akun admin pertama + mock data pengaduan (jalankan sekali saja)
router.get("/seed", async (req, res) => {
  try {
    // 1. Seed Admin
    let adminMsg = "Admin sudah ada.";
    const adminExists = await Admin.findOne({ email: "admin@sipemas.id" });
    if (!adminExists) {
      await Admin.create({
        name: "Super Admin SIPEMAS",
        email: "admin@sipemas.id",
        password: "Admin@123",
        department: "Administrasi Sistem",
        role: "admin",
      });
      adminMsg = "✅ Admin berhasil dibuat. Email: admin@sipemas.id | Pass: Admin@123";
    }

    // 2. Seed Mock Complaints
    let complaintMsg = "Data pengaduan awal sudah ada.";
    const complaintsCount = await Complaint.countDocuments();
    if (complaintsCount === 0) {
      await Complaint.create([
        {
          ticketId: "PGD-202606-001",
          title: "Jalan Berlubang Membahayakan Pengendara",
          category: "Infrastruktur",
          urgency: "Tinggi",
          status: "Diproses",
          location: "Jl. Sudirman No. 45, RT 02/RW 03",
          description: "Terdapat lubang besar di tengah jalan yang sudah menyebabkan beberapa pengendara motor terjatuh. Kondisi sangat membahayakan terutama saat malam hari karena tidak ada penerangan.",
          reporter: "Budi Santoso",
          isAnonymous: false,
          response: "Tim Dinas Pekerjaan Umum sudah menerima laporan dan akan segera mengirimkan petugas ke lokasi untuk pengecekan dan perbaikan.",
          respondedBy: "Dinas Pekerjaan Umum",
          respondedDate: "2026-06-09",
        },
        {
          ticketId: "PGD-202606-002",
          title: "Tumpukan Sampah Liar di Pinggir Kali",
          category: "Kebersihan",
          urgency: "Sedang",
          status: "Selesai",
          location: "Jl. A. Yani, dekat jembatan RT 05",
          description: "Sudah lebih dari 2 minggu tumpukan sampah tidak diangkut. Menimbulkan bau busuk dan dikhawatirkan menjadi sarang nyamuk penyebab DBD.",
          reporter: "Anonim",
          isAnonymous: true,
          response: "Sampah sudah berhasil diangkut dan lokasi telah dibersihkan oleh petugas Dinas Lingkungan Hidup pada tanggal 8 Juni 2026.",
          respondedBy: "Dinas Lingkungan Hidup",
          respondedDate: "2026-06-08",
        },
        {
          ticketId: "PGD-202606-003",
          title: "Lampu Jalan Padam Sejak 2 Minggu Lalu",
          category: "Fasilitas Publik",
          urgency: "Rendah",
          status: "Diajukan",
          location: "Jl. Merdeka Blok B, RT 04/RW 01",
          description: "5 titik lampu jalan di sepanjang Jl. Merdeka Blok B tidak menyala sejak 2 minggu yang lalu. Warga merasa tidak aman saat melintas pada malam hari.",
          reporter: "Siti Rahayu",
          isAnonymous: false,
        }
      ]);
      complaintMsg = "✅ Berhasil menambahkan 3 data pengaduan awal.";
    }

    // 3. Seed News
    let newsMsg = "Data berita awal sudah ada.";
    const newsCount = await News.countDocuments();
    if (newsCount === 0) {
      await News.create([
        {
          title: "Pemkab Pringsewu Intensifkan Program Cek Kesehatan Gratis di Seluruh Puskesmas",
          summary: "Pemerintah Kabupaten Pringsewu tengah mengintensifkan program Cek Kesehatan Gratis (CKG) untuk meningkatkan derajat kesehatan masyarakat di seluruh puskesmas.",
          content: "Pemkab Pringsewu menerbitkan Surat Edaran Bupati Pringsewu Nomor 54 Tahun 2026 untuk mendukung percepatan program Cek Kesehatan Gratis (CKG). Seluruh warga dapat memanfaatkan layanan ini di puskesmas terdekat tanpa biaya apapun. Program ini mencakup pemeriksaan tekanan darah, gula darah, kolesterol, dan pemeriksaan fisik umum. Masyarakat diimbau untuk memanfaatkan program ini sebaik-baiknya demi menjaga kesehatan keluarga.",
          category: "Kesehatan",
          source: "Dinas Kesehatan Kab. Pringsewu",
          image: "https://picsum.photos/seed/health-pringsewu/800/450",
          isFeatured: true,
          author: "Admin SIPEMAS",
        },
        {
          title: "Bupati Pringsewu Pimpin Apel Siaga Pencanangan Sensus Ekonomi 2026",
          summary: "Bupati H. Riyanto Pamungkas memimpin Apel Siaga Sensus Ekonomi 2026. Pendataan berlangsung mulai 15 Juni hingga 31 Agustus 2026.",
          content: "Sensus Ekonomi 2026 akan menjangkau seluruh pelaku usaha di Kabupaten Pringsewu, mulai dari pedagang kecil, UMKM, hingga perusahaan besar. Data yang dikumpulkan akan digunakan untuk perencanaan pembangunan ekonomi daerah yang lebih tepat sasaran. Petugas sensus akan bertugas langsung mendatangi lokasi usaha di seluruh kecamatan.",
          category: "Ekonomi",
          source: "Humas Pemkab Pringsewu",
          image: "https://picsum.photos/seed/ekonomi-pringsewu/800/450",
          isFeatured: false,
          author: "Admin SIPEMAS",
        },
        {
          title: "BPBD Pringsewu Tingkatkan Kesiapsiagaan Hadapi Karhutla dan Kekeringan",
          summary: "BPBD Kabupaten Pringsewu meningkatkan kesiapsiagaan menghadapi potensi kebakaran hutan dan kekeringan di enam kecamatan rawan.",
          content: "Beberapa kecamatan yang perlu diwaspadai meliputi Ambarawa, Banyumas, Gadingrejo, Pagelaran, Pardasuka, dan Sukoharjo. BPBD telah menyiapkan tim reaksi cepat dan armada pemadam untuk mengantisipasi kejadian darurat. Masyarakat diimbau tidak membakar lahan sembarangan selama musim kemarau berlangsung.",
          category: "Bencana",
          source: "BPBD Kab. Pringsewu",
          image: "https://picsum.photos/seed/bencana-pringsewu/800/450",
          isFeatured: false,
          author: "Admin SIPEMAS",
        },
        {
          title: "Pemkab Pringsewu Gelar Rapat Gugus Tugas Reforma Agraria 2026",
          summary: "Pemerintah Kabupaten Pringsewu mengadakan rapat persiapan Tim GTRA 2026 untuk mengoptimalkan penataan aset tanah di wilayah kabupaten.",
          content: "Rapat GTRA 2026 dihadiri oleh seluruh pejabat terkait dari Kantor Pertanahan, Dinas Pertanian, dan instansi lainnya. Program reforma agraria ini bertujuan menyelesaikan konflik pertanahan dan memberikan kepastian hukum atas kepemilikan lahan bagi masyarakat Pringsewu.",
          category: "Pemerintahan",
          source: "Sekretariat Daerah Kab. Pringsewu",
          image: "https://picsum.photos/seed/agraria-pringsewu/800/450",
          isFeatured: false,
          author: "Admin SIPEMAS",
        },
        {
          title: "Sekda Pringsewu Koordinasi Permohonan Hibah Aset untuk Fasilitas Publik",
          summary: "Sekda Kab. Pringsewu berkoordinasi dengan Pemprov Lampung terkait permohonan hibah aset daerah guna memperkuat fasilitas pelayanan publik.",
          content: "Hibah aset yang dimohonkan akan dimanfaatkan untuk pembangunan dan renovasi fasilitas publik di berbagai kecamatan. Langkah ini merupakan bagian dari upaya Pemkab Pringsewu meningkatkan kualitas pelayanan kepada masyarakat secara merata di seluruh wilayah kabupaten.",
          category: "Infrastruktur",
          source: "Sekretariat Daerah Kab. Pringsewu",
          image: "https://picsum.photos/seed/infrastruktur-pringsewu/800/450",
          isFeatured: false,
          author: "Admin SIPEMAS",
        },
        {
          title: "SMAN 1 Pringsewu Umumkan Hasil Seleksi Penerimaan Siswa Baru 2026/2027",
          summary: "SMA Negeri 1 Pringsewu mengumumkan hasil seleksi penerimaan siswa baru 2026/2027. Daftar ulang dijadwalkan 11–12 Juni 2026.",
          content: "Seleksi penerimaan siswa baru SMAN 1 Pringsewu tahun ini diikuti oleh ratusan calon siswa dari berbagai SMP di Kabupaten Pringsewu. Pengumuman resmi dapat dilihat di papan pengumuman sekolah maupun di website resmi sekolah. Calon siswa yang diterima wajib melakukan daftar ulang sesuai jadwal.",
          category: "Pendidikan",
          source: "SMAN 1 Pringsewu",
          image: "https://picsum.photos/seed/pendidikan-pringsewu/800/450",
          isFeatured: false,
          author: "Admin SIPEMAS",
        },
      ]);
      newsMsg = "✅ Berhasil menambahkan 6 berita awal.";
    }

    res.json({
      admin: adminMsg,
      complaints: complaintMsg,
      news: newsMsg,
    });
  } catch (err) {
    res.status(500).json({ message: "Gagal menjalankan seeding.", error: err.message });
  }
});

module.exports = router;
