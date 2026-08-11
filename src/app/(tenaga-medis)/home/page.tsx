import imgLogo from "@/imports/95da2fac70b2e2724b5eb403f9459aa2f8a9d722.png";
import imgAvatar from "@/imports/RekomendasiMenuMakanan/1d83fb33772946dc7a5d9ae07619cd5d603ea19a.png";

const NAV_ITEMS = [
  {
    label: "Dashboard",
    icon: (
      <svg width="20" height="20" viewBox="0 0 30 29" fill="none">
        <path d="M3 3h10v10H3V3zm14 0h10v10H17V3zm0 14h10v10H17V17zm-14 0h10v10H3V17z" fill="#A6C4F1" />
      </svg>
    ),
    active: true,
  },
  {
    label: "Profil Pasien",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" fill="white" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Riwayat Konsumsi pasien",
    icon: (
      <svg width="22" height="22" viewBox="0 0 30 31" fill="none">
        <path d="M4 4h16a2 2 0 012 2v22a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 10h12M6 15h9M6 20h5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Rekomendasi Menu Makanan",
    icon: (
      <svg width="22" height="22" viewBox="0 0 30 31" fill="none">
        <rect x="1" y="2" width="28" height="18" rx="2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 28h10M1 20h28" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 8l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Support",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="8" stroke="#475569" strokeWidth="1.5" />
        <path d="M10 6v5M10 13v1" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    muted: true,
  },
];

const STAT_CARDS = [
  { label: "Total Pasien Terdaftar", value: "100", sub: "" },
  { label: "Asesmen Hari Ini", value: "55", sub: "Pasien" },
  { label: "Kepatuhan Meal Plan", value: "10", sub: "Pasien" },
];

const PROGRESS_BARS = [
  { label: "Berhasil", color: "#0aa026", pct: 63 },
  { label: "Dalam Proses", color: "#ffd760", pct: 47 },
  { label: "Tidak Berhasil", color: "#a00a0a", pct: 41 },
];

const PATIENTS = [
  { initials: "AS", name: "Andi Saputra", info: "52 tahun | Laki-laki", note: "Gula Darah Melonjak, saat asesmen ke-3 (Senin, 10 Februari 2025)" },
  { initials: "AS", name: "Andi Saputra", info: "52 tahun | Laki-laki", note: "Gula Darah Melonjak, saat asesmen ke-3 (Senin, 10 Februari 2025)" },
  { initials: "AS", name: "Andi Saputra", info: "52 tahun | Laki-laki", note: "Gula Darah Melonjak, saat asesmen ke-3 (Senin, 10 Februari 2025)" },
  { initials: "AS", name: "Andi Saputra", info: "52 tahun | Laki-laki", note: "Gula Darah Melonjak, saat asesmen ke-3 (Senin, 10 Februari 2025)" },
];

function PatientCard({ initials, name, info, note }: { initials: string; name: string; info: string; note: string }) {
  return (
    <div className="bg-[#fae2e2] rounded-2xl p-5 flex gap-4">
      <div className="flex flex-col items-center gap-1 shrink-0">
        <div className="w-[90px] h-[90px] rounded-full bg-[#BBDFFF] border border-[#4694B8]/30 flex items-center justify-center">
          <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 28, color: "#001c37" }}>{initials}</span>
        </div>
        <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 500, fontSize: 14, color: "#001c37", textAlign: "center", marginTop: 6 }}>{name}</span>
        <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 400, fontSize: 12, color: "#001c37" }}>{info}</span>
      </div>
      <div className="flex flex-col justify-between flex-1 min-w-0">
        <div className="mb-3">
          <p style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 13, color: "#001c37" }}>Catatan :</p>
          <p style={{ fontFamily: "Poppins, sans-serif", fontWeight: 400, fontSize: 13, color: "#001c37" }}>{note}</p>
        </div>
        <div className="flex flex-col gap-2">
          <button className="flex items-center gap-2 bg-white rounded-xl px-4 py-2 shadow-sm w-full hover:bg-blue-50 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" fill="#002584" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#002584" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 500, fontSize: 14, color: "#001c37" }}>Profil Pasien</span>
          </button>
          <button className="flex items-center gap-2 bg-white rounded-xl px-4 py-2 shadow-sm w-full hover:bg-blue-50 transition-colors">
            <svg width="20" height="20" viewBox="0 0 30 31" fill="none">
              <path d="M4 4h16a2 2 0 012 2v22a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" stroke="#002584" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M6 10h12M6 15h9M6 20h5" stroke="#002584" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 500, fontSize: 14, color: "#001c37" }}>Riwayat Konsumsi Pasien</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen bg-[#f9f9ff]" style={{ fontFamily: "Poppins, sans-serif" }}>
      {/* Sidebar */}
      <aside className="w-56 shrink-0 relative">
        <div className="fixed top-0 left-0 w-56 h-full bg-[#a6c4f1] rounded-r-[40px] flex flex-col py-8 px-5 z-10">
          {/* Logo + Name */}
          <div className="flex flex-col items-center gap-2 mb-6">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center overflow-hidden shadow">
              <img src={imgLogo} alt="Logo" className="w-full h-full object-cover" />
            </div>
            <p style={{ fontWeight: 600, fontSize: 14, color: "#001c37", textAlign: "center", lineHeight: 1.3 }}>Puskesmas Halimun</p>
            <div className="bg-white border border-[#0747a5] rounded-full px-3 py-0.5 w-full text-center">
              <span style={{ fontWeight: 400, fontSize: 10, color: "#000" }}>Manajemen Gizi Pasien Diabetes</span>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex flex-col gap-1 flex-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                  item.active ? "bg-white shadow" : "hover:bg-white/40"
                }`}
              >
                <span className="shrink-0 w-6 flex items-center justify-center">{item.icon}</span>
                <span
                  style={{
                    fontWeight: 500,
                    fontSize: 13,
                    color: item.muted ? "#475569" : "#00201d",
                    lineHeight: 1.3,
                  }}
                >
                  {item.label}
                </span>
              </button>
            ))}
          </nav>

          {/* Logout */}
          <button className="mt-4 flex items-center justify-center gap-2 bg-[#ba2c27] rounded-[24px] py-3 shadow-md hover:bg-[#9e2520] transition-colors">
            <svg width="20" height="20" viewBox="0 0 27 29.83" fill="none">
              <path d="M10 5H5a2 2 0 00-2 2v16a2 2 0 002 2h5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M18 20l5-5-5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M23 15H10" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span style={{ fontWeight: 700, fontSize: 15, color: "white" }}>Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 pl-6 pr-8 py-6">
        {/* Top bar */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <h1
              style={{ fontWeight: 600, fontSize: 32, color: "#001c37", fontStyle: "italic", lineHeight: 1.2 }}
            >
              Dashboard Tenaga Medis
            </h1>
            <p style={{ fontWeight: 400, fontSize: 13, color: "#000", marginTop: 4 }}>
              Butuh bantuan? Lihat cara menggunakan website{" "}
              <span className="underline cursor-pointer">disini</span>
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right">
              <p style={{ fontWeight: 500, fontSize: 14, color: "#000" }}>Annisa Wijaya</p>
              <p style={{ fontWeight: 400, fontSize: 11, color: "#000" }}>Perawat Puskesmas Halimun</p>
            </div>
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-200 shadow">
              <img src={imgAvatar} alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-3 gap-5 mb-6">
          {STAT_CARDS.map((card) => (
            <div
              key={card.label}
              className="bg-white border border-[#204064] rounded-2xl shadow p-6 flex flex-col justify-between min-h-[160px]"
            >
              <p style={{ fontWeight: 500, fontSize: 18, color: "#000" }}>{card.label}</p>
              <div className="flex items-end justify-between mt-2">
                <span style={{ fontWeight: 600, fontSize: 64, color: "#000", lineHeight: 1 }}>{card.value}</span>
                {card.sub && (
                  <span style={{ fontWeight: 400, fontSize: 13, color: "#000", marginBottom: 8 }}>{card.sub}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Distribution section */}
        <div className="bg-white rounded-3xl shadow px-8 py-6 mb-6">
          <h2 style={{ fontWeight: 600, fontSize: 22, color: "#001c37", textAlign: "center", marginBottom: 20 }}>
            Distribusi Keberhasilan Pasien
          </h2>
          <div className="flex flex-col gap-5">
            {PROGRESS_BARS.map((bar) => (
              <div key={bar.label} className="flex items-center gap-4">
                <span style={{ fontWeight: 500, fontSize: 16, color: "#000", width: 130, shrink: 0 }}>{bar.label}</span>
                <div className="flex-1 bg-[#d9d9d9] rounded-xl h-8 overflow-hidden relative">
                  <div
                    className="h-full rounded-xl transition-all"
                    style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t-4 border-[#002584] mb-6" />

        {/* Patient list section */}
        <div>
          <h2 style={{ fontWeight: 600, fontSize: 22, color: "#000", marginBottom: 14 }}>
            Pasien Diabetes Tidak Terkontrol
          </h2>

          {/* Search */}
          <div className="relative mb-5 max-w-xs">
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="10.5" cy="10.5" r="6.5" stroke="#555" strokeWidth="2" />
                <line x1="15.5" y1="15.5" x2="21" y2="21" stroke="#555" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Cari Pasien"
              className="w-full pl-10 pr-4 py-2.5 bg-[#efecec] border border-black rounded-full text-sm placeholder:text-[#918888] placeholder:italic outline-none focus:ring-2 focus:ring-[#a6c4f1]"
              style={{ fontFamily: "Poppins, sans-serif" }}
            />
          </div>

          {/* Patient grid */}
          <div className="grid grid-cols-2 gap-4">
            {PATIENTS.map((p, i) => (
              <PatientCard key={i} {...p} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
