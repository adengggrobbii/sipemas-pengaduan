import { useEffect, useState } from "react";

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Menginisialisasi sistem...");
  const [visible, setVisible] = useState(true);

  const statusMessages = [
    "Menginisialisasi sistem...",
    "Memuat data pengaduan masyarakat...",
    "Menghubungkan ke server dinas terkait...",
    "Memverifikasi keamanan akses portal...",
    "Menyinkronkan database laporan...",
    "Sistem siap. Selamat datang.",
  ];

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 4 + 2;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setStatusText(statusMessages[statusMessages.length - 1]);
        setProgress(100);
        setTimeout(() => {
          setVisible(false);
          setTimeout(onFinish, 600);
        }, 600);
        return;
      }
      const msgIndex = Math.min(
        Math.floor((current / 100) * (statusMessages.length - 1)),
        statusMessages.length - 2
      );
      setStatusText(statusMessages[msgIndex]);
      setProgress(Math.floor(current));
    }, 220);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f0f7ff 0%, #e8f4fd 40%, #f0fdf4 100%)",
        transition: "opacity 0.6s ease",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "all" : "none",
        overflow: "hidden",
      }}
    >
      {/* Dot pattern background */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "radial-gradient(rgba(59,130,246,0.10) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }} />

      {/* Soft glow blobs */}
      <div style={{
        position: "absolute", top: "10%", left: "5%",
        width: 380, height: 380,
        background: "rgba(59,130,246,0.08)",
        borderRadius: "50%",
        filter: "blur(80px)",
        animation: "floatBlob 7s ease-in-out infinite",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", right: "5%",
        width: 300, height: 300,
        background: "rgba(16,185,129,0.07)",
        borderRadius: "50%",
        filter: "blur(80px)",
        animation: "floatBlob 9s ease-in-out infinite reverse",
      }} />

      {/* Main content card */}
      <div style={{
        position: "relative",
        zIndex: 10,
        textAlign: "center",
        padding: "40px 32px",
        width: "100%",
        maxWidth: 440,
        background: "rgba(255,255,255,0.8)",
        backdropFilter: "blur(16px)",
        borderRadius: 24,
        border: "1.5px solid rgba(219,234,254,0.9)",
        boxShadow: "0 20px 60px rgba(59,130,246,0.10), 0 4px 16px rgba(0,0,0,0.06)",
      }}>

        {/* Logo */}
        <div style={{
          width: 72, height: 72,
          margin: "0 auto 20px",
          background: "linear-gradient(135deg, #2563eb, #0891b2)",
          borderRadius: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 24px rgba(37,99,235,0.30)",
          animation: "pulseLogo 2.5s ease-in-out infinite",
        }}>
          <span style={{ fontSize: 32, color: "white" }}>🏛️</span>
        </div>

        {/* System name */}
        <h1 style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 900,
          fontSize: "clamp(1.5rem, 5vw, 2rem)",
          letterSpacing: "0.06em",
          background: "linear-gradient(90deg, #1d4ed8, #0891b2)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: 4,
        }}>SIPEMAS</h1>

        <p style={{
          fontFamily: "sans-serif",
          fontSize: "0.72rem",
          letterSpacing: "0.15em",
          color: "#64748b",
          textTransform: "uppercase",
          fontWeight: 600,
          marginBottom: 32,
        }}>Sistem Pengaduan Masyarakat</p>

        {/* Progress bar */}
        <div style={{
          background: "#e2e8f0",
          borderRadius: 99,
          height: 8,
          width: "100%",
          overflow: "hidden",
          marginBottom: 14,
        }}>
          <div style={{
            height: "100%",
            width: `${progress}%`,
            background: "linear-gradient(90deg, #2563eb, #0891b2)",
            borderRadius: 99,
            transition: "width 0.2s ease",
          }} />
        </div>

        {/* Status row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{
            fontFamily: "monospace",
            fontSize: "0.68rem",
            color: "#64748b",
          }}>{statusText}</span>
          <span style={{
            fontFamily: "monospace",
            fontWeight: 700,
            fontSize: "0.78rem",
            color: "#2563eb",
          }}>{progress}%</span>
        </div>

        {/* Loading dots */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          gap: 8, marginTop: 24,
        }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{
              width: 8, height: 8,
              borderRadius: "50%",
              background: i === 0 ? "#2563eb" : i === 1 ? "#0891b2" : "#10b981",
              animation: `dotPulse 1.2s ease-in-out ${i * 0.2}s infinite`,
            }} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes floatBlob {
          0%, 100% { transform: translateY(0px) scale(1); }
          50%       { transform: translateY(-18px) scale(1.04); }
        }
        @keyframes pulseLogo {
          0%, 100% { box-shadow: 0 8px 24px rgba(37,99,235,0.30); }
          50%       { box-shadow: 0 8px 36px rgba(37,99,235,0.50); }
        }
        @keyframes dotPulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50%       { opacity: 1;   transform: scale(1.4); }
        }
      `}</style>
    </div>
  );
}
