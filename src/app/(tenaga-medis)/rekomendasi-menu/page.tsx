"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, FileX, User, Menu, X } from "lucide-react";

type StatusType = "Aktif" | "Belum Ada" | "Overdue" | "Selesai";

interface Patient {
  id: number;
  medicalRecordNumber: string;
  name: string;
  age: string;
  gender: "MALE" | "FEMALE" | null;
  lastVisit: string;
  mealPlan: string;
  status: StatusType;
  hasActivePlan: boolean;
}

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

function calculateAge(birthDate: string | null): string {
  if (!birthDate) return "-";
  const today = new Date();
  const birth = new Date(birthDate);
  if (isNaN(birth.getTime())) return "-";
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age >= 0 ? `${age} th` : "-";
}

function initialsFromName(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function StatusBadge({ status }: { status: StatusType }) {
  const styles: Record<StatusType, string> = {
    Aktif: "bg-[#daffd6] border-[rgba(23,112,45,0.29)] text-[#001c37]",
    "Belum Ada": "bg-[#e7e7e7] border-[rgba(34,25,2,0.29)] text-[#001c37]",
    Overdue: "bg-[#ffd6d6] border-[rgba(80,7,7,0.29)] text-[#001c37]",
    Selesai: "bg-[#fff3d6] border-[rgba(80,59,7,0.29)] text-[#001c37]",
  };
  return <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full border-2 text-sm font-['Poppins',sans-serif] font-normal whitespace-nowrap ${styles[status]}`}>{status}</span>;
}

function Avatar({ initials }: { initials: string }) {
  return (
    <div className="flex items-center justify-center size-[38px] rounded-full bg-[#dbeafe] shrink-0">
      <span className="text-[#1d4ed8] text-xs font-bold font-['Poppins',sans-serif]">{initials}</span>
    </div>
  );
}

const GRID_COLS = "55px minmax(220px, 1.5fr) 80px 1.2fr 1fr 1fr 160px";
const SEARCH_DEBOUNCE_MS = 400;

export default function App() {
  const router = useRouter();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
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

  useEffect(() => {
    fetchCurrentUser();

    const fetchPatients = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        if (!token) {
          console.error("Token tidak ditemukan");
          setIsLoading(false);
          return;
        }

        const response = await fetch("http://localhost:7000/api/patients", {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
        });

        const result = await response.json();

        if (!response.ok) {
          console.error("Gagal mengambil data pasien:", result);
          setIsLoading(false);
          return;
        }

        const mapped: Patient[] = (result.data || []).map((p: any) => ({
          id: p.patient_id,
          medicalRecordNumber: p.medical_record_number,
          name: p.patient_name,
          age: p.age ? `${p.age} th` : calculateAge(p.birth_date),
          gender: p.gender,
          lastVisit: "-",
          mealPlan: "-",
          status: "Belum Ada",
          hasActivePlan: false,
        }));

        setPatients(mapped);
      } catch (error) {
        console.error("Fetch patients error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPatients();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAppliedSearch(searchInput.trim());
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const filteredPatients = appliedSearch ? patients.filter((p) => p.name.toLowerCase().includes(appliedSearch.toLowerCase())) : patients;

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("mealplan-user");
    router.replace("/login");
  };

  return (
    <div className="flex min-h-screen bg-[#f9f9ff] font-['Poppins',sans-serif] relative overflow-x-hidden" style={{ fontFamily: "'Poppins', sans-serif" }}>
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

      {/* Main content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-auto w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            {/* Tombol Hamburger Mobile */}
            <button onClick={() => setMobileMenuOpen(true)} className="p-2.5 bg-white rounded-xl shadow-xs border border-gray-200 md:hidden text-gray-700 hover:bg-gray-50 transition-colors shrink-0 cursor-pointer">
              <Menu size={20} />
            </button>

            {/* Page title */}
            <div>
              <h1 className="text-[#001c37] text-2xl sm:text-4xl font-semibold italic">Rekomendasi Menu Makanan</h1>
              <p className="text-black text-xs sm:text-base mt-1">Input kondisi pasien dan generate rencana makan 7 hari ke depan</p>
            </div>
          </div>

          {/* User info Dinamis */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-800 leading-tight">{currentUser?.full_name || currentUser?.username || "Memuat..."}</p>
              <p className="text-xs text-gray-500 leading-tight">{currentUser?.tenant?.tenant_name || "Puskesmas"}</p>
            </div>
            <div className="size-[42px] sm:size-[52px] rounded-full overflow-hidden bg-gray-200 flex items-center justify-center shrink-0 border border-gray-300">
              <User className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500" />
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div className="mb-6 w-full max-w-sm">
          <div className="relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500">
              <Search size={18} />
            </div>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Cari Pasien..."
              className="w-full bg-[#efecec] border border-black rounded-full pl-10 pr-4 py-2 text-sm sm:text-base text-[#918888] italic placeholder:text-[#918888] outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
        </div>

        {/* Table card */}
        <div className="pb-10 w-full">
          <div
            className="rounded-2xl overflow-hidden shadow-sm overflow-x-auto w-full"
            style={{
              background: "linear-gradient(to bottom, #c9d0f5 0%, #c9d0f5 60px, white 60px)",
            }}
          >
            <div style={{ minWidth: "900px" }}>
              {/* Table header (Kunjungan Terakhir & Meal Plan dibuat text-center) */}
              <div className="grid items-center px-6 py-4 border-b-2 border-[#d9d9d9]" style={{ gridTemplateColumns: GRID_COLS }}>
                <span className="text-[#001c37] font-medium text-base">ID</span>
                <span className="text-[#001c37] font-medium text-base">Nama Pasien</span>
                <span className="text-[#001c37] font-medium text-base">Usia</span>
                <span className="text-[#001c37] font-medium text-base text-center">Kunjungan Terakhir</span>
                <span className="text-[#001c37] font-medium text-base text-center">Meal Plan</span>
                <span className="text-[#001c37] font-medium text-base">Status</span>
                <span className="text-[#001c37] font-medium text-base">Aksi</span>
              </div>

              {/* Loading state */}
              {isLoading && <div className="px-6 py-10 text-center text-gray-500 text-sm">Memuat data pasien...</div>}

              {/* Empty state */}
              {!isLoading && filteredPatients.length === 0 && (
                <div className="flex flex-col items-center justify-center py-10 gap-2">
                  <FileX size={32} className="text-[#cbd5e1]" strokeWidth={1.5} />
                  <span className="text-sm text-gray-500">{appliedSearch ? "Pasien tidak ditemukan" : "Belum ada data pasien"}</span>
                </div>
              )}

              {/* Rows (Data Kunjungan Terakhir & Meal Plan dibuat text-center) */}
              {!isLoading &&
                filteredPatients.map((p) => (
                  <div key={p.id} className="grid items-center px-6 py-4 border-b border-[#d9d9d9] last:border-b-0 hover:bg-blue-50/40 transition-colors" style={{ gridTemplateColumns: GRID_COLS }}>
                    <span className="text-black text-base">{p.id}</span>
                    <div className="flex items-center gap-3">
                      <Avatar initials={initialsFromName(p.name)} />
                      <span className="text-black text-base">{p.name}</span>
                    </div>

                    <span className="text-black text-base">{p.age}</span>
                    <span className="text-black text-base text-center">{p.lastVisit}</span>
                    <span className="text-black text-base text-center">{p.mealPlan}</span>
                    <div>
                      <StatusBadge status={p.status} />
                    </div>
                    <div>
                      <button
                        onClick={() => router.push(`/rekomendasi-menu/${p.id}/asesmen-kesehatan/identitas-pasien`)}
                        className={`px-4 py-2 rounded-xl text-white text-sm font-medium shadow transition-opacity hover:opacity-80 cursor-pointer ${p.hasActivePlan ? "bg-[#b6b8bb]" : "bg-[#001a42]"}`}
                      >
                        Buat Meal Plan
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
