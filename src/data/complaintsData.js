// ── DATA AWAL PENGADUAN (MOCK DATA) ───────────────────────────
export const initialComplaints = [
  {
    id: "PGD-202606-001",
    title: "Jalan Berlubang Membahayakan Pengendara",
    category: "Infrastruktur",
    urgency: "Tinggi",
    status: "Diproses",
    location: "Jl. Sudirman No. 45, RT 02/RW 03",
    description: "Terdapat lubang besar di tengah jalan yang sudah menyebabkan beberapa pengendara motor terjatuh. Kondisi sangat membahayakan terutama saat malam hari karena tidak ada penerangan.",
    reporter: "Budi Santoso",
    isAnonymous: false,
    date: "2026-06-08",
    image: null,
    response: "Tim Dinas Pekerjaan Umum sudah menerima laporan dan akan segera mengirimkan petugas ke lokasi untuk pengecekan dan perbaikan.",
    respondedBy: "Dinas Pekerjaan Umum",
    respondedDate: "2026-06-09",
  },
  {
    id: "PGD-202606-002",
    title: "Tumpukan Sampah Liar di Pinggir Kali",
    category: "Kebersihan",
    urgency: "Sedang",
    status: "Selesai",
    location: "Jl. A. Yani, dekat jembatan RT 05",
    description: "Sudah lebih dari 2 minggu tumpukan sampah tidak diangkut. Menimbulkan bau busuk dan dikhawatirkan menjadi sarang nyamuk penyebab DBD.",
    reporter: "Anonim",
    isAnonymous: true,
    date: "2026-06-05",
    image: null,
    response: "Sampah sudah berhasil diangkut dan lokasi telah dibersihkan oleh petugas Dinas Lingkungan Hidup pada tanggal 8 Juni 2026.",
    respondedBy: "Dinas Lingkungan Hidup",
    respondedDate: "2026-06-08",
  },
  {
    id: "PGD-202606-003",
    title: "Lampu Jalan Padam Sejak 2 Minggu Lalu",
    category: "Fasilitas Publik",
    urgency: "Rendah",
    status: "Diajukan",
    location: "Jl. Merdeka Blok B, RT 04/RW 01",
    description: "5 titik lampu jalan di sepanjang Jl. Merdeka Blok B tidak menyala sejak 2 minggu yang lalu. Warga merasa tidak aman saat melintas pada malam hari.",
    reporter: "Siti Rahayu",
    isAnonymous: false,
    date: "2026-06-09",
    image: null,
    response: null,
    respondedBy: null,
    respondedDate: null,
  },
];

export const categoryOptions = [
  { value: "Infrastruktur", icon: "🏗️", color: "stripe-infra" },
  { value: "Kebersihan", icon: "♻️", color: "stripe-clean" },
  { value: "Keamanan", icon: "🔒", color: "stripe-security" },
  { value: "Kesehatan", icon: "🏥", color: "stripe-health" },
  { value: "Pendidikan", icon: "📚", color: "stripe-edu" },
  { value: "Fasilitas Publik", icon: "🏛️", color: "stripe-infra" },
  { value: "Lainnya", icon: "📋", color: "stripe-other" },
];

export const urgencyOptions = ["Tinggi", "Sedang", "Rendah"];
export const statusOptions = ["Diajukan", "Diproses", "Selesai", "Ditolak"];

export const contactList = [
  { name: "Dinas Pekerjaan Umum", icon: "🏗️", phone: "(0729) 21234", desc: "Jalan, jembatan, drainase, gedung publik" },
  { name: "Dinas Lingkungan Hidup", icon: "🌿", phone: "(0729) 21456", desc: "Sampah, kebersihan, penghijauan, polusi" },
  { name: "Dinas Kesehatan", icon: "🏥", phone: "(0729) 21678", desc: "Puskesmas, wabah penyakit, sanitasi" },
  { name: "Satuan Polisi PP", icon: "🔒", phone: "(0729) 21890", desc: "Ketertiban umum, PKL liar, bangunan liar" },
  { name: "PLN UP3 Setempat", icon: "⚡", phone: "123", desc: "Listrik padam, tiang roboh, kabel putus" },
  { name: "Kepolisian Sektor", icon: "🚔", phone: "110", desc: "Kejahatan, kecelakaan, gangguan keamanan" },
  { name: "Pemadam Kebakaran", icon: "🚒", phone: "113", desc: "Kebakaran dan penyelamatan darurat" },
  { name: "Ambulans / Gawat Darurat", icon: "🚑", phone: "119", desc: "Pertolongan pertama dan kedaruratan medis" },
];

export function generateId() {
  const now = new Date();
  const ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}`;
  const rand = String(Math.floor(Math.random() * 900) + 100);
  return `PGD-${ym}-${rand}`;
}

export function getCategoryIcon(cat) {
  const found = categoryOptions.find((c) => c.value === cat);
  return found ? found.icon : "📋";
}

export function getCategoryStripe(cat) {
  const map = {
    "Infrastruktur": "stripe-infra",
    "Kebersihan": "stripe-clean",
    "Keamanan": "stripe-security",
    "Kesehatan": "stripe-health",
    "Pendidikan": "stripe-edu",
    "Fasilitas Publik": "stripe-infra",
    "Lainnya": "stripe-other",
  };
  return map[cat] || "stripe-other";
}

export function getStatusClass(status) {
  const map = {
    "Diajukan": "badge-submitted",
    "Diproses": "badge-processing",
    "Selesai": "badge-done",
    "Ditolak": "badge-rejected",
  };
  return map[status] || "badge-submitted";
}

export function getUrgencyClass(urgency) {
  const map = { "Tinggi": "urgency-high", "Sedang": "urgency-medium", "Rendah": "urgency-low" };
  return map[urgency] || "urgency-low";
}
