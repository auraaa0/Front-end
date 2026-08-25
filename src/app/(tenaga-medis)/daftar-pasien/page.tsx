"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, FolderOpen, Plus, Menu, X } from "lucide-react";

type StatusType = "Normal" | "pre-Diabetes" | "tdk-terkontrol" | "terkontrol" | "Belum Asesmen";

const STATUS_CONFIG: Record<StatusType, { label: string; bg: string; border: string }> = {
  Normal: { label: "Normal", bg: "#70cd52", border: "#35791e" },
  "pre-Diabetes": { label: "Pre-Diabetes", bg: "#ff97de", border: "#8e0061" },
  "tdk-terkontrol": {
    label: "Diabetes Tidak Terkontrol",
    bg: "#ff8686",
    border: "#550a0a",
  },
  terkontrol: {
    label: "Diabetes Terkontrol",
    bg: "#ffb486",
    border: "#5f2d0f",
  },
  "Belum Asesmen": {
    label: "Belum Asesmen",
    bg: "#9ca3af",
    border: "#4b5563",
  },
};

const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/home",
    icon: (
      <svg width="20" height="20" viewBox="0 0 30 29" fill="none">
        <path d="M3 3h10v10H3V3zm14 0h10v10H17V3zm0 14h10v10H17V17zm-14 0h10v10H3V17z" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Profil Pasien",
    href: "/daftar-pasien",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" fill="currentColor" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Rekomendasi Menu Makanan",
    href: "/rekomendasi-menu",
    icon: (
      <svg width="22" height="22" viewBox="0 0 30 31" fill="none">
        <rect x="1" y="2" width="28" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 28h10M1 20h28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 8l3 3 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Support",
    href: "#",
    muted: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 6v5M10 13v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

function StatusBadge({ status }: { status: StatusType }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG["Belum Asesmen"];
  return (
    <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full text-white text-[11px] font-semibold whitespace-nowrap border" style={{ backgroundColor: cfg.bg, borderColor: cfg.border }}>
      {cfg.label}
    </span>
  );
}

interface PatientRow {
  id: number;
  name: string;
  age: number;
  status: StatusType;
  nextCheckup: string;
}

export default function App() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [patients, setPatients] = useState<PatientRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("mealplan-user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const fetchData = async () => {
      try {
        setIsLoading(true);
        const token = localStorage.getItem("accessToken");

        if (!token) {
          setErrorMessage("Sesi login tidak ditemukan.");
          return;
        }

        const [patientsRes, assessmentsRes] = await Promise.all([
          fetch("http://localhost:7000/api/patients", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("http://localhost:7000/api/assessments", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        const patientsResult = await patientsRes.json();
        const assessmentsResult = await assessmentsRes.json();

        if (!patientsRes.ok) {
          setErrorMessage(patientsResult.message || "Gagal mengambil data pasien.");
          return;
        }

        const rawPatients = patientsResult.data || [];
        const rawAssessments = assessmentsRes.ok ? assessmentsResult.data || [] : [];

        const mappedPatients: PatientRow[] = rawPatients.map((patient: any) => {
          const patientAssessments = rawAssessments.filter((a: any) => a.patient?.patient_id === patient.patient_id || a.patient_id === patient.patient_id);

          let status: StatusType = "Belum Asesmen";
          let nextCheckupStr = "Belum ada";

          if (patientAssessments.length > 0) {
            patientAssessments.sort((a: any, b: any) => new Date(b.assessment_date).getTime() - new Date(a.assessment_date).getTime());

            const latestAssessment = patientAssessments[0];

            if (latestAssessment.blood_sugar_classification?.category) {
              const cat = latestAssessment.blood_sugar_classification.category.toLowerCase();
              if (cat.includes("tidak terkontrol") || cat.includes("diabetes")) {
                status = "tdk-terkontrol";
              } else if (cat.includes("pre")) {
                status = "pre-Diabetes";
              } else if (cat.includes("terkontrol")) {
                status = "terkontrol";
              } else {
                status = "Normal";
              }
            } else {
              status = "Normal";
            }

            if (latestAssessment.next_checkup_date) {
              const d = new Date(latestAssessment.next_checkup_date);
              if (!isNaN(d.getTime())) {
                nextCheckupStr = d.toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                });
              }
            }
          }

          return {
            id: patient.patient_id,
            name: patient.patient_name,
            age: patient.age ?? 0,
            status: status,
            nextCheckup: nextCheckupStr,
          };
        });

        setPatients(mappedPatients);
      } catch (error) {
        console.error("Fetch error:", error);
        setErrorMessage("Tidak dapat terhubung ke server.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const filtered = patients.filter((patient) => {
    const keyword = search.toLowerCase();
    return patient.name.toLowerCase().includes(keyword) || patient.id.toString().includes(keyword);
  });

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("mealplan-user");
    router.replace("/login");
  };

  return (
    <div className="min-h-screen flex w-full relative overflow-x-hidden" style={{ backgroundColor: "#f9f9ff", fontFamily: "'Poppins', sans-serif" }}>
      {/* Mobile Drawer / Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex md:hidden">
          <div className="w-72 bg-[#a6c4f1] h-full p-6 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-bold text-base text-[#001c37]">{user?.tenant?.tenant_name || "Puskesmas Halimun"}</h2>
                <button onClick={() => setMobileMenuOpen(false)} className="p-1 text-gray-800 cursor-pointer">
                  <X size={24} />
                </button>
              </div>
              <nav className="flex flex-col gap-2 font-medium text-sm text-[#001c37]">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => {
                      if (item.href !== "#") {
                        setMobileMenuOpen(false);
                        router.push(item.href);
                      }
                    }}
                    className="flex items-center gap-3 py-2.5 px-3 rounded-xl bg-white/60 hover:bg-white text-left font-semibold transition-colors cursor-pointer"
                  >
                    <span className="text-[#002584]">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
            <button onClick={handleLogout} className="w-full py-3 bg-[#ba2c27] text-white rounded-2xl font-bold text-sm shadow-sm cursor-pointer">
              Log Out
            </button>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      <main className="flex-1 flex flex-col px-4 sm:px-6 md:px-8 py-4 sm:py-6 min-w-0 max-w-7xl mx-auto w-full">
        {/* Top bar */}
        <div className="flex justify-between items-center mb-6">
          {/* Tombol Hamburger Mobile */}
          <button onClick={() => setMobileMenuOpen(true)} className="p-2.5 bg-white rounded-xl shadow-xs border border-gray-200 md:hidden text-gray-700 hover:bg-gray-50 transition-colors shrink-0 cursor-pointer">
            <Menu size={20} />
          </button>

          <div className="flex items-center gap-3 shrink-0 ml-auto">
            <div className="text-right hidden sm:block">
              <p className="font-semibold text-[#001c37] text-sm leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
                {user?.full_name || "Annisa Wijaya"}
              </p>
              <p className="text-[11px] text-gray-500" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Perawat Puskesmas Halimun
              </p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-white shadow bg-gray-100 flex items-center justify-center shrink-0">
              <img
                src="/images/logo-profil.png"
                alt="logo-profil"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = "none";
                }}
              />
            </div>
          </div>
        </div>

        {/* Page heading */}
        <div className="mb-6">
          <h1 className="italic font-semibold text-[#001c37] text-3xl sm:text-4xl leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Profil Pasien
          </h1>
          <p className="text-black text-sm mt-1" style={{ fontFamily: "'Poppins', sans-serif", fontStyle: "italic" }}>
            Kelola informasi dan data pasien
          </p>
        </div>

        {/* Search + Add button */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="relative w-full max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama pasien..."
              className="w-full pl-11 pr-4 py-3 rounded-full border border-[#d1d5db] bg-white text-sm outline-none focus:border-[#2a5695] transition-colors shadow-xs"
              style={{ fontFamily: "'Poppins', sans-serif", color: "#333" }}
            />
          </div>
          <button
            type="button"
            onClick={() => router.push("/daftar-pasien/tambah-pasien")}
            className="flex items-center justify-center gap-2 bg-[#202020] hover:bg-[#3d3838] transition-colors text-white font-semibold rounded-xl px-5 py-3 text-sm whitespace-nowrap cursor-pointer shadow-sm"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <Plus size={16} />
            Tambah Pasien
          </button>
        </div>

        {errorMessage && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-xl text-sm">{errorMessage}</div>}

        {/* Patient Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#dbeafe] overflow-hidden w-full">
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left border-collapse min-w-[850px]">
              <thead>
                <tr className="bg-[#d8e2ff] text-[#1e3a8a] border-b border-[#cbdceb]">
                  <th className="py-4 px-6 font-semibold text-sm w-20 text-center">No</th>
                  <th className="py-4 px-6 font-semibold text-sm text-center">Nama Pasien</th>
                  <th className="py-4 px-6 font-semibold text-sm w-28 text-center">Usia</th>
                  <th className="py-4 px-6 font-semibold text-sm w-48 text-center">Kategori</th>
                  <th className="py-4 px-6 font-semibold text-sm w-48 text-center">Checkup Mendatang</th>
                  <th className="py-4 px-6 font-semibold text-sm w-40 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="text-center text-gray-400 py-12 text-sm">
                      Memuat data pasien dari database...
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center text-gray-400 py-12 text-sm">
                      Tidak ada pasien ditemukan.
                    </td>
                  </tr>
                ) : (
                  filtered.map((patient, index) => (
                    <tr key={patient.id} className="hover:bg-blue-50/30 transition-colors">
                      <td className="py-4 px-6 text-gray-700 text-sm font-medium text-center">{index + 1}</td>
                      <td className="py-4 px-6 text-gray-900 text-sm font-semibold text-center">{patient.name}</td>
                      <td className="py-4 px-6 text-gray-700 text-sm font-medium text-center">{patient.age} th</td>
                      <td className="py-4 px-6 text-center">
                        <StatusBadge status={patient.status} />
                      </td>
                      <td className="py-4 px-6 text-gray-700 text-sm font-medium text-center">{patient.nextCheckup}</td>
                      <td className="py-4 px-6 text-center">
                        <button
                          type="button"
                          onClick={() => {
                            router.push(`/daftar-pasien/${patient.id}/profil-pasien`);
                          }}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs font-semibold bg-[#0f172a] hover:bg-black transition-colors cursor-pointer shadow-xs whitespace-nowrap"
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                          <FolderOpen size={14} />
                          Lihat Pasien
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
