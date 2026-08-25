"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User as UserIcon, Search, AlertCircle, Loader2, Menu, X } from "lucide-react";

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

const PROGRESS_BARS = [
  { label: "Berhasil", color: "#0aa026", pct: 63 },
  { label: "Dalam Proses", color: "#ffd760", pct: 47 },
  { label: "Tidak Berhasil", color: "#a00a0a", pct: 41 },
];

function PatientCard({ patient }: { patient: any }) {
  const router = useRouter();

  const initials = patient.patient_name
    ? patient.patient_name
        .split(" ")
        .map((w: string) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "PS";

  const infoText = `${patient.age ?? "-"} tahun | ${patient.gender === "MALE" ? "Laki-laki" : "Perempuan"}`;
  const noteText = patient.latest_note || patient.complication || "Diabetes Tidak Terkontrol / Perlu Perhatian Khusus";

  return (
    <div className="bg-[#fae2e2] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 shadow-sm border border-rose-200 w-full">
      <div className="flex flex-col items-center sm:items-start gap-1 shrink-0 text-center sm:text-left">
        <div className="w-[75px] h-[75px] sm:w-[90px] sm:h-[90px] rounded-full bg-[#BBDFFF] border border-[#4694B8]/30 flex items-center justify-center shadow-inner">
          <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 24, color: "#001c37" }} className="sm:text-[28px]">
            {initials}
          </span>
        </div>
        <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 13, color: "#001c37" }} className="mt-2 line-clamp-1 sm:text-[14px]">
          {patient.patient_name}
        </span>
        <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 400, fontSize: 11, color: "#4f5b6e" }} className="sm:text-[12px]">
          {infoText}
        </span>
      </div>

      <div className="flex flex-col justify-between flex-1 min-w-0">
        <div className="mb-3 bg-white/60 p-2.5 rounded-xl">
          <p style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 11, color: "#991b1b" }}>Catatan Asesmen:</p>
          <p style={{ fontFamily: "Poppins, sans-serif", fontWeight: 400, fontSize: 12, color: "#1e293b" }} className="line-clamp-2">
            {noteText}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <button
            onClick={() => router.push(`/daftar-pasien/${patient.patient_id}/profil-pasien`)}
            className="flex items-center justify-center gap-2 bg-white rounded-xl px-3 py-2 shadow-xs w-full hover:bg-blue-50 transition-colors cursor-pointer border border-gray-100"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" fill="#002584" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#002584" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 500, fontSize: 12, color: "#001c37" }} className="sm:text-[13px]">
              Profil Pasien
            </span>
          </button>

          <button
            onClick={() => router.push(`/daftar-pasien/${patient.patient_id}/profil-pasien`)}
            className="flex items-center justify-center gap-2 bg-white rounded-xl px-3 py-2 shadow-xs w-full hover:bg-blue-50 transition-colors cursor-pointer border border-gray-100"
          >
            <svg width="16" height="16" viewBox="0 0 30 31" fill="none">
              <path d="M4 4h16a2 2 0 012 2v22a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" stroke="#002584" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M6 10h12M6 15h9M6 20h5" stroke="#002584" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 500, fontSize: 12, color: "#001c37" }} className="sm:text-[13px]">
              Riwayat Konsumsi
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [patients, setPatients] = useState<any[]>([]);
  const [assessments, setAssessments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const fetchCurrentUser = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) return;

      const response = await fetch("http://localhost:7000/api/auth/me", {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      const result = await response.json();
      if (response.ok) {
        setCurrentUser(result.data);
      }
    } catch (error) {
      console.error("Gagal mengambil data user login:", error);
    }
  };

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        setIsLoading(false);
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

      if (patientsRes.ok) {
        setPatients(patientsResult.data || []);
      }
      if (assessmentsRes.ok) {
        setAssessments(assessmentsResult.data || []);
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
    fetchData();
  }, []);

  const totalPatients = patients.length;
  const todayStr = new Date().toISOString().slice(0, 10);
  const todayAssessmentsCount = assessments.filter((a) => {
    if (!a.assessment_date) return false;
    return a.assessment_date.slice(0, 10) === todayStr;
  }).length;

  const mealPlanCount = assessments.filter((a) => a.meal_plan_id || a.meal_plan).length;

  const uncontrolledPatients = patients.filter((p) => {
    const patientAssessments = assessments.filter((a) => a.patient?.patient_id === p.patient_id || a.patient_id === p.patient_id);
    if (patientAssessments.length === 0) return false;

    patientAssessments.sort((a, b) => new Date(b.assessment_date).getTime() - new Date(a.assessment_date).getTime());
    const latestCat = patientAssessments[0]?.blood_sugar_classification?.category?.toLowerCase() || "";
    return latestCat.includes("tidak terkontrol") || latestCat.includes("diabetes");
  });

  const filteredPatients = uncontrolledPatients.filter((p) => {
    const keyword = searchQuery.toLowerCase();
    return p.patient_name?.toLowerCase().includes(keyword) || p.medical_record_number?.toLowerCase().includes(keyword);
  });

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("mealplan-user");
    router.replace("/login");
  };

  return (
    <div className="w-full min-h-screen bg-[#f9f9ff] overflow-x-hidden relative" style={{ fontFamily: "Poppins, sans-serif" }}>
      {/* Mobile Drawer / Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex md:hidden">
          <div className="w-72 bg-[#a6c4f1] h-full p-6 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-bold text-base text-[#001c37]">{currentUser?.tenant?.tenant_name || "Puskesmas Halimun"}</h2>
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

      {/* Container utama dashboard */}
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 mb-6">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* Tombol Hamburger Mobile */}
            <button onClick={() => setMobileMenuOpen(true)} className="p-2 bg-white rounded-xl shadow-xs border border-gray-200 md:hidden text-gray-700 hover:bg-gray-50 transition-colors shrink-0 cursor-pointer">
              <Menu size={20} />
            </button>

            <div className="min-w-0">
              <h1 style={{ fontWeight: 600, fontSize: 20, color: "#001c37", fontStyle: "italic", lineHeight: 1.2 }} className="sm:text-[32px] truncate">
                Dashboard Tenaga Medis
              </h1>
              <p style={{ fontWeight: 400, fontSize: 11, color: "#000", marginTop: 2 }} className="sm:text-[13px] truncate">
                Butuh bantuan? Lihat cara menggunakan <span className="underline cursor-pointer text-blue-700">disini</span>
              </p>
            </div>
          </div>

          {/* Top Nav Profile */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="text-right hidden sm:block">
              <p style={{ fontWeight: 500, fontSize: 14, color: "#000" }} className="leading-tight">
                {currentUser?.full_name || currentUser?.username || "Memuat..."}
              </p>
              <p style={{ fontWeight: 400, fontSize: 11, color: "#000" }} className="leading-tight">
                {currentUser?.tenant?.tenant_name || "Puskesmas"}
              </p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-gray-200 shadow bg-gray-100 flex items-center justify-center shrink-0">
              <img
                src="/images/logo-profil.png"
                alt="Avatar"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = "none";
                }}
              />
            </div>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div
            onClick={() => router.push("/daftar-pasien")}
            className="bg-white border border-[#204064] rounded-2xl shadow-sm p-5 flex flex-col justify-between min-h-[130px] sm:min-h-[150px] hover:border-blue-600 hover:shadow-md transition-all cursor-pointer group"
          >
            <p style={{ fontWeight: 500, fontSize: 15, color: "#000" }} className="group-hover:text-blue-600 transition-colors">
              Total Pasien Terdaftar
            </p>
            <div className="flex items-end justify-between mt-2">
              <span style={{ fontWeight: 600, fontSize: 42, color: "#000", lineHeight: 1 }} className="sm:text-[56px]">
                {isLoading ? <Loader2 className="w-7 h-7 animate-spin text-blue-600" /> : totalPatients}
              </span>
              <span style={{ fontWeight: 400, fontSize: 13, color: "#000", marginBottom: 4 }}>Orang</span>
            </div>
          </div>

          <div
            onClick={() => router.push("/rekomendasi-menu")}
            className="bg-white border border-[#204064] rounded-2xl shadow-sm p-5 flex flex-col justify-between min-h-[130px] sm:min-h-[150px] hover:border-blue-600 hover:shadow-md transition-all cursor-pointer group"
          >
            <p style={{ fontWeight: 500, fontSize: 15, color: "#000" }} className="group-hover:text-blue-600 transition-colors">
              Asesmen Hari Ini
            </p>
            <div className="flex items-end justify-between mt-2">
              <span style={{ fontWeight: 600, fontSize: 42, color: "#000", lineHeight: 1 }} className="sm:text-[56px]">
                {isLoading ? <Loader2 className="w-7 h-7 animate-spin text-blue-600" /> : todayAssessmentsCount}
              </span>
              <span style={{ fontWeight: 400, fontSize: 13, color: "#000", marginBottom: 4 }}>Pasien</span>
            </div>
          </div>

          <div
            onClick={() => router.push("/rekomendasi-menu")}
            className="bg-white border border-[#204064] rounded-2xl shadow-sm p-5 flex flex-col justify-between min-h-[130px] sm:min-h-[150px] hover:border-blue-600 hover:shadow-md transition-all cursor-pointer group"
          >
            <p style={{ fontWeight: 500, fontSize: 15, color: "#000" }} className="group-hover:text-blue-600 transition-colors">
              Kepatuhan Meal Plan
            </p>
            <div className="flex items-end justify-between mt-2">
              <span style={{ fontWeight: 600, fontSize: 42, color: "#000", lineHeight: 1 }} className="sm:text-[56px]">
                {isLoading ? <Loader2 className="w-7 h-7 animate-spin text-blue-600" /> : mealPlanCount}
              </span>
              <span style={{ fontWeight: 400, fontSize: 13, color: "#000", marginBottom: 4 }}>Pasien</span>
            </div>
          </div>
        </div>

        {/* Distribution section */}
        <div className="bg-white rounded-3xl shadow-sm px-5 sm:px-8 py-6 mb-6 border border-gray-100">
          <h2 style={{ fontWeight: 600, fontSize: 18, color: "#001c37", textAlign: "center", marginBottom: 20 }} className="sm:text-[22px]">
            Distribusi Keberhasilan Pasien
          </h2>
          <div className="flex flex-col gap-5">
            {PROGRESS_BARS.map((bar) => (
              <div key={bar.label} className="flex flex-col gap-1.5 w-full">
                <div className="flex justify-between items-center text-sm">
                  <span style={{ fontWeight: 500, fontSize: 13, color: "#000" }}>{bar.label}</span>
                  <span style={{ fontWeight: 600, fontSize: 13, color: "#555" }}>{bar.pct}%</span>
                </div>
                <div className="w-full bg-[#d9d9d9] rounded-full h-5 overflow-hidden relative shadow-inner">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${bar.pct}%`, backgroundColor: bar.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t-4 border-[#002584] mb-6 rounded-full" />

        {/* Patient list section */}
        <div>
          <h2 style={{ fontWeight: 600, fontSize: 18, color: "#000", marginBottom: 14 }} className="sm:text-[22px]">
            Pasien Diabetes Tidak Terkontrol
          </h2>

          {/* Search */}
          <div className="relative mb-5 max-w-md w-full">
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="10.5" cy="10.5" r="6.5" stroke="#555" strokeWidth="2" />
                <line x1="15.5" y1="15.5" x2="21" y2="21" stroke="#555" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Cari Pasien berdasarkan Nama / No. RM"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#efecec] border border-black rounded-full text-sm placeholder:text-[#918888] placeholder:italic outline-none focus:ring-2 focus:ring-[#a6c4f1]"
              style={{ fontFamily: "Poppins, sans-serif" }}
            />
          </div>

          {/* Patient grid */}
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              <span className="ml-2 text-sm text-gray-600 font-medium">Memuat data pasien...</span>
            </div>
          ) : filteredPatients.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 sm:p-8 text-center border border-gray-200">
              <AlertCircle className="w-10 h-10 text-amber-500 mx-auto mb-2" />
              <p className="text-gray-800 font-semibold text-base">Tidak ada pasien dengan kategori Diabetes Tidak Terkontrol</p>
              <p className="text-gray-500 text-sm mt-1">Semua pasien Anda berada dalam kondisi terkontrol atau belum ada asesmen.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredPatients.map((p) => (
                <PatientCard key={p.patient_id} patient={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
