"use client";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, User, Menu, X } from "lucide-react";

// ── NAV_ITEMS ─────────────────────────────────────────────────────────────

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

// ── Steps ─────────────────────────────────────────────────────────────────

const steps = [
  { num: 1, label: "Identitas Pasien", pos: "bottom" },
  { num: 2, label: "Profil Kesehatan", pos: "top" },
  { num: 3, label: "Hasil Lab", pos: "bottom" },
  { num: 4, label: "Meal Plan", pos: "top" },
];

function StepProgress() {
  const currentStep = 2; // Langkah aktif saat ini (Profil Kesehatan)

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

function FormField({ label, placeholder, required, value, onChange }: { label: string; placeholder: string; required?: boolean; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="font-['Poppins',sans-serif] font-medium text-black text-sm sm:text-base">
        {label}
        {required && <span className="text-[#ec4949] ml-1">*</span>}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full h-[46px] sm:h-[48px] px-4
          bg-white border-2 border-[#d9d9d9] rounded-[10px]
          font-['Poppins',sans-serif] font-medium text-black text-sm sm:text-base
          placeholder:text-gray-400 placeholder:italic
          focus:outline-none focus:border-[#001a42]
          transition-colors shadow-sm
        "
      />
    </div>
  );
}

function SelectField({ label, placeholder, value, onChange }: { label: string; placeholder: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="font-['Poppins',sans-serif] font-medium text-black text-sm sm:text-base">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full h-[46px] sm:h-[48px] px-4
          bg-white border-2 border-[#d9d9d9] rounded-[10px]
          font-['Poppins',sans-serif] font-medium text-sm sm:text-base
          appearance-none cursor-pointer
          focus:outline-none focus:border-[#001a42]
          transition-colors shadow-sm
        "
        style={{ color: value ? "#000" : "#9b9b9b" }}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        <option value="sedentary">Sedentary (tidak aktif)</option>
        <option value="light">Ringan (olahraga 1-3x/minggu)</option>
        <option value="moderate">Sedang (olahraga 3-5x/minggu)</option>
        <option value="active">Aktif (olahraga 6-7x/minggu)</option>
        <option value="very_active">Sangat Aktif (kerja fisik berat)</option>
      </select>
    </div>
  );
}

function CalcField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="font-['Poppins',sans-serif] font-medium text-black text-sm sm:text-base">{label}</label>
      <div className="w-full h-[46px] sm:h-[48px] px-4 bg-[#dae9ff] border-2 border-[#bed8ff] rounded-[10px] flex items-center shadow-sm">
        <span className="font-['Poppins',sans-serif] font-semibold text-black text-sm sm:text-base">{value || "-"}</span>
      </div>
    </div>
  );
}

type PatientLite = {
  patient_name: string;
  age: number | null;
  gender: "MALE" | "FEMALE";
};

export default function App() {
  const router = useRouter();
  const params = useParams();
  const idPasien = params.idPasien as string;

  const [patient, setPatient] = useState<PatientLite | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [aktivitas, setAktivitas] = useState("");
  const [beratBadan, setBeratBadan] = useState("");
  const [tinggiBadan, setTinggiBadan] = useState("");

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
      try {
        const token = localStorage.getItem("accessToken");
        if (!token) return;

        const res = await fetch(`http://localhost:7000/api/patients/${idPasien}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const result = await res.json();
        if (res.ok) {
          setPatient(result.data);
        }
      } catch (error) {
        console.error("Fetch patient error:", error);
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

  const bmi = beratBadan && tinggiBadan ? (parseFloat(beratBadan) / Math.pow(parseFloat(tinggiBadan) / 100, 2)).toFixed(1) : "";

  const activityMultipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };

  const weight = parseFloat(beratBadan);
  const height = parseFloat(tinggiBadan);
  const age = patient?.age ?? null;
  const gender = patient?.gender ?? null;

  const bmrRaw = beratBadan && tinggiBadan && age !== null && gender ? (gender === "MALE" ? 66.5 + 13.75 * weight + 5.003 * height - 6.75 * age : 655.1 + 9.563 * weight + 1.85 * height - 4.676 * age) : null;

  const bmr = bmrRaw !== null && aktivitas ? String(Math.round(bmrRaw * (activityMultipliers[aktivitas] ?? 1))) + " kcal" : bmrRaw !== null ? String(Math.round(bmrRaw)) + " kcal" : "";

  return (
    <div className="min-h-screen w-full font-['Poppins',sans-serif] bg-[#f9f9ff] pb-16 relative overflow-x-hidden">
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

      {/* Navbar */}
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 pt-6 pb-2 w-full">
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
            <p className="font-['Poppins',sans-serif] font-medium text-sm sm:text-base text-black leading-tight">{currentUser?.full_name || currentUser?.username || "Memuat..."}</p>
            <p className="font-['Poppins',sans-serif] font-normal text-xs text-gray-500 leading-tight">{currentUser?.tenant?.tenant_name || "Puskesmas"}</p>
          </div>
          <div className="rounded-full overflow-hidden flex items-center justify-center text-gray-500 font-semibold text-lg shrink-0 bg-gray-200 border border-gray-300" style={{ width: 42, height: 42 }}>
            <User className="w-5 h-5 text-gray-500" />
          </div>
        </div>
      </div>

      {/* Page title */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-2 w-full">
        <h1 className="font-['Poppins',sans-serif] font-semibold italic text-2xl sm:text-3xl md:text-4xl leading-tight text-[#001c37]">Asesmen Kondisi &nbsp;- Pasien {patient?.patient_name || "..."}</h1>
        <p className="font-['Poppins',sans-serif] font-normal text-xs sm:text-sm text-black mt-2 max-w-2xl">Tinjau identitas, catat profil kesehatan dan hasil laboratorium pasien sebagai dasar rekomendasi makanan.</p>
      </div>

      {/* Step progress */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-2 pb-4 w-full">
        <StepProgress />
      </div>

      {/* Main card */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="bg-white rounded-[24px] sm:rounded-[32px] shadow-sm border border-gray-100 p-5 sm:p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            {/* Left — form fields */}
            <div className="flex flex-col gap-6">
              <SelectField label="Tingkat Aktivitas" placeholder="Pilih tingkat aktivitas" value={aktivitas} onChange={setAktivitas} />
              <FormField label="Berat Badan (kg)" placeholder="Contoh: 65" value={beratBadan} onChange={setBeratBadan} />
              <FormField label="Tinggi Badan (cm)" placeholder="Contoh: 170" value={tinggiBadan} onChange={setTinggiBadan} />
            </div>

            {/* Right — calculated results */}
            <div className="w-full">
              <div className="bg-[#e3eeff] border-2 border-dashed border-[#cee2ff] rounded-[16px] sm:rounded-[20px] p-5 sm:p-6 md:p-8 flex flex-col gap-6 shadow-sm">
                <CalcField label="IMT / BMI" value={bmi} />
                <CalcField label="BMR (Kebutuhan Kalori Dasar)" value={bmr} />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between mt-10 sm:mt-12 pt-6 border-t border-gray-100 flex-wrap gap-4">
            <button
              type="button"
              onClick={() => router.push(`/rekomendasi-menu/${idPasien}/asesmen-kesehatan/identitas-pasien`)}
              className="h-11 px-6 sm:px-8 rounded-[10px] border-[3px] border-[#c7c7c7] bg-[#f3f3f3] font-['Poppins',sans-serif] font-medium text-sm sm:text-base text-[#9a9a9a] hover:bg-[#e8e8e8] transition-colors cursor-pointer shadow-sm w-full sm:w-auto text-center"
            >
              PREVIOUS
            </button>
            <button
              type="button"
              onClick={() => router.push(`/rekomendasi-menu/${idPasien}/asesmen-kesehatan/hasil-lab`)}
              className="h-11 px-8 sm:px-10 rounded-[10px] border-[3px] border-[#c6dcff] bg-[#e7f1ff] font-['Poppins',sans-serif] font-medium text-sm sm:text-base text-[#4f7aba] hover:bg-[#d8e9ff] transition-colors cursor-pointer shadow-sm w-full sm:w-auto text-center"
            >
              NEXT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
