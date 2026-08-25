"use client";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, User, Menu, X } from "lucide-react";

// ── Types (sesuai response GET /api/patients/:id) ──────────────────────────

type Allergy = {
  allergy_id: number;
  allergen_id: number;
  allergy_name: string;
};

type Patient = {
  patient_id: number;
  medical_record_number: string;
  patient_name: string;
  birth_date: string;
  age: number | null;
  gender: "MALE" | "FEMALE";
  whatsapp_number: string | null;
  occupation: string | null;
  address: string | null;
  allergies: Allergy[];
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

// ── Step indicator ────────────────────────────────────────────────────────────

const steps = [
  { num: 1, label: "Identitas Pasien", pos: "bottom" },
  { num: 2, label: "Profil Kesehatan", pos: "top" },
  { num: 3, label: "Hasil Lab", pos: "bottom" },
  { num: 4, label: "Meal Plan", pos: "top" },
];

function StepProgress() {
  const currentStep = 1; // Langkah aktif saat ini (Identitas Pasien)

  return (
    <div className="w-full max-w-3xl mx-auto px-2 sm:px-4 py-6">
      <div className="flex items-center justify-between relative">
        {/* Garis latar belakang penghubung antar step */}
        <div className="absolute left-6 right-6 sm:left-8 sm:right-8 top-1/2 -translate-y-1/2 h-[3px] bg-[#001453] z-0" />

        {steps.map((step) => {
          const isActive = step.num === currentStep;
          const isTop = step.pos === "top";

          return (
            <div key={step.num} className="relative z-10 flex flex-col items-center bg-[#f9f9ff] px-1 sm:px-2">
              {/* Label di atas jika pos-nya 'top' */}
              {isTop && <span className="mb-2 font-['Poppins',sans-serif] font-medium text-[10px] sm:text-xs md:text-sm text-black text-center whitespace-nowrap">{step.label}</span>}
              {!isTop && <div className="h-[22px] sm:h-[26px]" />}

              <div
                className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full flex items-center justify-center font-['Poppins',sans-serif] font-bold text-base sm:text-xl transition-all shadow-sm ${
                  isActive ? "bg-[#D3DAFA] text-[#001453] border-[3px] border-[#001453] scale-110" : "bg-[#D3DAFA] text-[#001453] border border-transparent"
                }`}
              >
                {step.num}
              </div>

              {/* Label di bawah jika pos-nya 'bottom' */}
              {!isTop && <span className="mt-2 font-['Poppins',sans-serif] font-medium text-[10px] sm:text-xs md:text-sm text-black text-center whitespace-nowrap">{step.label}</span>}
              {isTop && <div className="h-[22px] sm:h-[26px]" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Form field components ─────────────────────────────────────────────────────

function FieldLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <p className="text-[14px] sm:text-[15px] font-medium font-['Poppins',sans-serif] text-black mb-2">
      {children}
      {required && <span className="text-[#ec4949] ml-0.5">*</span>}
    </p>
  );
}

function ReadonlyInput({ value }: { value: string }) {
  return <div className="bg-white border-2 border-[#d9d9d9] rounded-[10px] px-4 py-3 text-[14px] sm:text-[15px] font-medium font-['Poppins',sans-serif] text-black">{value || "-"}</div>;
}

function ReadonlyTextarea({ value }: { value: string }) {
  return <div className="bg-white border-2 border-[#d9d9d9] rounded-[10px] px-4 py-3 text-[14px] sm:text-[15px] font-medium font-['Poppins',sans-serif] text-black min-h-[80px]">{value || "-"}</div>;
}

function AgeField({ value }: { value: string }) {
  return (
    <div className="bg-[#e3eeff] border-2 border-[#cee2ff] rounded-[10px] p-3">
      <p className="text-[14px] sm:text-[15px] font-medium font-['Poppins',sans-serif] text-black mb-2">Usia (tahun)</p>
      <div className="bg-[#dae9ff] border-2 border-[#bed8ff] rounded-[10px] px-4 py-3 text-[14px] sm:text-[15px] font-medium font-['Poppins',sans-serif] text-black">{value || "-"}</div>
    </div>
  );
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(iso: string | null | undefined): string {
  if (!iso) return "-";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "-";
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function genderLabel(gender: "MALE" | "FEMALE" | undefined): string {
  if (gender === "MALE") return "Laki-laki";
  if (gender === "FEMALE") return "Perempuan";
  return "-";
}

function genderBadgeColor(gender: "MALE" | "FEMALE" | undefined): string {
  return gender === "MALE" ? "bg-[#3c6fc0]" : "bg-[#c03c75]";
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function App() {
  const router = useRouter();
  const params = useParams();
  const idPasien = params.idPasien as string;

  const [patient, setPatient] = useState<Patient | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Ambil data user yang sedang login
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
    if (!idPasien) return;

    const fetchPatient = async () => {
      setIsLoading(true);
      try {
        const token = localStorage.getItem("accessToken");
        if (!token) {
          console.error("Token tidak ditemukan");
          return;
        }

        const res = await fetch(`http://localhost:7000/api/patients/${idPasien}`, {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
        });

        const result = await res.json();

        if (!res.ok) {
          console.error("Gagal mengambil pasien:", result);
          return;
        }

        setPatient(result.data);
      } catch (error) {
        console.error("Fetch patient error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCurrentUser();
    fetchPatient();
  }, [idPasien]);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("mealplan-user");
    router.replace("/login");
  };

  const allergyText = patient?.allergies && patient.allergies.length > 0 ? patient.allergies.map((a) => a.allergy_name).join(", ") : "-";

  const initial = patient?.patient_name?.trim()?.charAt(0)?.toUpperCase() || "?";

  return (
    <div className="min-h-screen bg-[#f9f9ff] font-['Poppins',sans-serif] pb-16 relative overflow-x-hidden" style={{ fontFamily: "'Poppins', sans-serif" }}>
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

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 w-full">
        {/* ── Header ── */}
        <header className="flex items-center justify-between mb-6 sm:mb-8">
          <div className="flex items-center gap-3">
            {/* Tombol Hamburger Mobile */}
            <button onClick={() => setMobileMenuOpen(true)} className="p-2.5 bg-white rounded-xl shadow-xs border border-gray-200 md:hidden text-gray-700 hover:bg-gray-50 transition-colors shrink-0 cursor-pointer">
              <Menu size={20} />
            </button>

            <button type="button" className="flex items-center gap-2 group cursor-pointer" onClick={() => router.push("/rekomendasi-menu")}>
              <div className="bg-white rounded-full w-10 h-8 flex items-center justify-center shadow-sm border border-gray-200">
                <ArrowLeft size={18} className="text-black" />
              </div>
              <span className="text-[15px] sm:text-[16px] font-medium text-black">Keluar</span>
            </button>
          </div>

          {/* Top Nav Dinamis */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-[14px] sm:text-[15px] font-medium text-black leading-tight">{currentUser?.full_name || currentUser?.username || "Memuat..."}</p>
              <p className="text-[11px] font-normal text-gray-500 leading-tight mt-0.5">{currentUser?.tenant?.tenant_name || "Puskesmas"}</p>
            </div>
            <div className="w-[42px] h-[42px] sm:w-[52px] sm:h-[52px] rounded-full overflow-hidden bg-gray-200 shrink-0 border border-gray-300 flex items-center justify-center">
              <User className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500" />
            </div>
          </div>
        </header>

        {/* ── Title ── */}
        <div className="mb-6">
          <h1 className="text-[26px] sm:text-[36px] lg:text-[42px] font-semibold italic text-[#001c37] leading-tight mb-2 sm:mb-3">Asesmen Kondisi &nbsp;- Pasien {patient?.patient_name || "..."}</h1>
          <p className="text-[13px] sm:text-[15px] font-normal text-black max-w-[700px] leading-relaxed">Tinjau identitas, catat profil kesehatan dan hasil laboratorium pasien sebagai dasar rekomendasi makanan.</p>
        </div>

        {/* ── Step indicator ── */}
        <StepProgress />

        {isLoading && <div className="text-center py-10 text-[15px] text-gray-500">Memuat data pasien...</div>}

        {!isLoading && patient && (
          <>
            {/* ── Patient card ── */}
            <div className="bg-white border border-[#c2dbff] rounded-[20px] p-4 sm:p-6 lg:p-8 mb-10 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 mb-8">
                <div className="w-20 h-20 sm:w-[100px] sm:h-[100px] rounded-full bg-[#fedbfd] flex items-center justify-center shrink-0">
                  <span className="text-[32px] sm:text-[42px] font-bold text-[#d81da3]">{initial}</span>
                </div>

                <div className="flex flex-col gap-3 w-full sm:w-auto">
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="bg-[#fedbfd] rounded-[10px] px-3 sm:px-4 py-1.5">
                      <span className="text-[24px] sm:text-[36px] font-bold text-[#d81da3] leading-none">{patient.patient_name}</span>
                    </div>
                    <div className={`${genderBadgeColor(patient.gender)} rounded-[15px] px-3 sm:px-4 py-1`}>
                      <span className="text-[14px] sm:text-[16px] font-medium text-white">{genderLabel(patient.gender)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer"
                    onClick={() => {
                      if (!patient.whatsapp_number) return;
                      const phone = patient.whatsapp_number.replace(/^0/, "62");
                      window.open(`https://wa.me/${phone}`, "_blank");
                    }}
                  >
                    <img src="/images/whatsapp.png" alt="WhatsApp" className="w-[24px] h-[24px] sm:w-[28px] sm:h-[28px] object-contain" />
                    <span className="text-[14px] sm:text-[16px] font-medium text-black">Hubungi Pasien</span>
                  </button>
                </div>
              </div>

              {/* Form fields — 3 columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                <div className="flex flex-col gap-4">
                  <div>
                    <FieldLabel>Tanggal lahir</FieldLabel>
                    <ReadonlyInput value={formatDate(patient.birth_date)} />
                  </div>
                  <AgeField value={patient.age != null ? String(patient.age) : "-"} />
                </div>

                <div className="flex flex-col gap-4">
                  <div>
                    <FieldLabel required>Alergi / pantangan</FieldLabel>
                    <ReadonlyTextarea value={allergyText} />
                  </div>
                  <div>
                    <FieldLabel required>Alamat</FieldLabel>
                    <ReadonlyTextarea value={patient.address || "-"} />
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <div>
                    <FieldLabel required>Profesi</FieldLabel>
                    <ReadonlyInput value={patient.occupation || "-"} />
                  </div>
                  <div>
                    <FieldLabel required>WhatsApp</FieldLabel>
                    <ReadonlyInput value={patient.whatsapp_number || "-"} />
                  </div>
                </div>
              </div>
            </div>

            {/* ── NEXT button ── */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => router.push(`/rekomendasi-menu/${idPasien}/asesmen-kesehatan/profil-kesehatan`)}
                className="bg-[#e7f1ff] border-2 border-[#c6dcff] rounded-[10px] px-8 py-2.5 text-[15px] sm:text-[16px] font-medium text-[#4f7aba] hover:bg-[#d6e7ff] transition-colors cursor-pointer shadow-sm w-full sm:w-auto text-center"
              >
                NEXT
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
