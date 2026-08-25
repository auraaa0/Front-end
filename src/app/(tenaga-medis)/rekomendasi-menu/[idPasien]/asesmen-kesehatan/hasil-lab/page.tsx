"use client";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Calendar, ChevronDown, ArrowLeft, Check, User, Menu, X } from "lucide-react";

const steps = [
  { number: 1, label: "Identitas Pasien", labelPos: "bottom" },
  { number: 2, label: "Profil Kesehatan", labelPos: "top" },
  { number: 3, label: "Hasil Lab", labelPos: "bottom" },
  { number: 4, label: "Meal Plan", labelPos: "top" },
];

const currentStep = 3;

const condisiOptions = [
  { id: "anemia", label: "Anemia" },
  { id: "thalasemia", label: "Thalasemia" },
  { id: "hamil", label: "Hamil" },
  { id: "transfusi", label: "Pernah transfusi darah <3 bulan lalu" },
  { id: "hemoglobinopati", label: "Hemoglobinopati" },
  { id: "ginjal", label: "Gangguan Ginjal Kronik" },
];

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

type PatientLite = {
  patient_name: string;
};

function StepperRow() {
  return (
    <div className="flex w-full items-center justify-center max-w-4xl mx-auto overflow-x-auto py-2">
      {steps.map((step, index) => (
        <div key={step.number} className="flex flex-1 items-center last:flex-none min-w-[70px] sm:min-w-[110px]">
          <div className="flex w-full sm:w-[110px] flex-col items-center">
            {step.labelPos === "top" && <span className="mb-2 text-center text-[10px] sm:text-sm font-medium text-black whitespace-nowrap">{step.label}</span>}
            {step.labelPos !== "top" && <div className="h-[18px] sm:h-[22px]" />}

            <div className={`flex h-10 w-10 sm:h-[56px] sm:w-[56px] items-center justify-center rounded-full bg-[#D3DAFA] shadow-sm ${step.number === currentStep ? "border-[3px] border-[#001453]" : ""}`}>
              <span className="text-base sm:text-2xl font-medium text-black">{step.number}</span>
            </div>

            {step.labelPos === "bottom" && <span className="mt-2 text-center text-[10px] sm:text-sm font-medium text-black whitespace-nowrap">{step.label}</span>}
            {step.labelPos !== "bottom" && <div className="h-[18px] sm:h-[22px]" />}
          </div>

          {index < steps.length - 1 && <div className="h-[3px] flex-1 bg-[#001453] min-w-[10px]" />}
        </div>
      ))}
    </div>
  );
}

function CheckboxItem({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <button type="button" onClick={onChange} className="flex gap-3 sm:gap-4 items-center group text-left cursor-pointer w-full">
      <span className="shrink-0 flex items-center justify-center rounded-[12px] sm:rounded-[15px] border-[3px] border-[#001a42] bg-white shadow-sm w-9 h-9 sm:w-[44px] sm:h-[44px]">
        {checked && <Check size={20} strokeWidth={3} color="#001A42" />}
      </span>
      <span className="font-['Poppins',sans-serif] font-normal text-sm sm:text-base md:text-lg text-black leading-snug">{label}</span>
    </button>
  );
}

function FormField({
  label,
  required,
  placeholder,
  yellow,
  tall,
  value,
  onChange,
  error,
}: {
  label: string;
  required?: boolean;
  placeholder?: string;
  yellow?: boolean;
  tall?: boolean;
  value: string;
  onChange: (v: string) => void;
  error?: boolean;
}) {
  const borderClass = error ? "border-[#ec4949] focus:border-[#ec4949]" : yellow ? "bg-[#fff6d0] border-[#fee99b] focus:border-[#b78e05]" : "bg-white border-[#d9d9d9] focus:border-[#001a42]";

  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="font-['Poppins',sans-serif] font-medium text-sm sm:text-base text-black">
        {label}
        {required && <span className="text-[#ec4949] ml-1">*</span>}
      </label>
      {tall ? (
        <textarea
          placeholder={placeholder}
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full rounded-[10px] border-[3px] px-4 py-3 font-['Poppins',sans-serif] text-sm sm:text-base text-black resize-none outline-none transition-colors placeholder:text-gray-400 placeholder:italic shadow-sm ${
            error ? "border-[#ec4949]" : "border-[#d9d9d9] bg-white focus:border-[#001a42]"
          }`}
        />
      ) : (
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full h-[46px] sm:h-[48px] rounded-[10px] border-[3px] px-4 font-['Poppins',sans-serif] text-sm sm:text-base outline-none transition-colors placeholder:text-gray-400 placeholder:italic shadow-sm ${yellow ? "bg-[#fff6d0]" : "bg-white"} ${borderClass}`}
        />
      )}
    </div>
  );
}

function BloodPressureField({ sistol, diastol, onChangeSistol, onChangeDiastol, error }: { sistol: string; diastol: string; onChangeSistol: (v: string) => void; onChangeDiastol: (v: string) => void; error?: boolean }) {
  const inputBorder = error ? "border-[#ec4949]" : "border-[#d9d9d9] focus:border-[#001a42]";

  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="font-['Poppins',sans-serif] font-medium text-sm sm:text-base text-black">
        Tekanan Darah
        <span className="text-[#ec4949] ml-1">*</span>
      </label>
      <div className="flex items-center gap-2 sm:gap-3">
        <input
          type="text"
          maxLength={3}
          value={sistol}
          onChange={(e) => onChangeSistol(e.target.value)}
          placeholder="120"
          className={`w-20 sm:w-24 h-[46px] sm:h-[48px] rounded-[10px] border-[3px] bg-white text-center font-['Poppins',sans-serif] text-sm sm:text-base outline-none transition-colors placeholder:text-gray-400 placeholder:italic shadow-sm ${inputBorder}`}
        />
        <span className="font-['Poppins',sans-serif] font-medium text-xl text-black">/</span>
        <input
          type="text"
          maxLength={3}
          value={diastol}
          onChange={(e) => onChangeDiastol(e.target.value)}
          placeholder="80"
          className={`w-20 sm:w-24 h-[46px] sm:h-[48px] rounded-[10px] border-[3px] bg-white text-center font-['Poppins',sans-serif] text-sm sm:text-base outline-none transition-colors placeholder:text-gray-400 placeholder:italic shadow-sm ${inputBorder}`}
        />
        <span className="text-xs sm:text-sm text-gray-500 italic ml-1">mmHg</span>
      </div>
    </div>
  );
}

function CheckupDateField({ value, onChange, error }: { value: string; onChange: (v: string) => void; error?: boolean }) {
  const inputRef = useRef<HTMLInputElement>(null);

  const displayText = value
    ? new Date(value).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : null;

  const openPicker = () => {
    const input = inputRef.current;
    if (!input) return;
    try {
      if ("showPicker" in HTMLInputElement.prototype) {
        input.showPicker();
      } else {
        input.focus();
        input.click();
      }
    } catch (error) {
      console.error("Gagal membuka kalender:", error);
      input.focus();
    }
  };

  return (
    <div
      className={`relative flex items-center gap-3 h-[46px] sm:h-[48px] rounded-[10px] border-2 bg-white px-4 transition-colors cursor-pointer shadow-sm ${error ? "border-[#ec4949]" : "border-[#b9d4fd] hover:border-[#001a42]"}`}
      onClick={openPicker}
    >
      <Calendar size={18} color="#001A42" />

      <span className={`font-['Poppins',sans-serif] font-medium text-sm sm:text-base ${displayText ? "text-black" : "text-[#b1b1b1]"}`}>
        {displayText || (
          <>
            Checkup berikutnya <span className="text-[#ff2a2a]">*</span>
          </>
        )}
      </span>

      <ChevronDown size={18} color="#001A42" className="ml-auto" />

      <input ref={inputRef} type="date" value={value} onChange={(e) => onChange(e.target.value)} className="absolute w-0 h-0 opacity-0 pointer-events-none" tabIndex={-1} />
    </div>
  );
}

export default function App() {
  const router = useRouter();
  const params = useParams();
  const idPasien = params.idPasien as string;

  const [patient, setPatient] = useState<PatientLite | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [validationError, setValidationError] = useState<string[] | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [form, setForm] = useState({
    hba1c: "",
    gdp: "",
    gds: "",
    gd2pp: "",
    komplikasi: "",
    sgot: "",
    sgpt: "",
    ureum: "",
    kreatinin: "",
  });
  const [sistol, setSistol] = useState("");
  const [diastol, setDiastol] = useState("");
  const [checkupDate, setCheckupDate] = useState("");

  const toggle = (id: string) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  const setField = (key: keyof typeof form) => (v: string) => setForm((prev) => ({ ...prev, [key]: v }));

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

  const handleSubmit = () => {
    setSubmitAttempted(true);

    const missing: string[] = [];
    if (!form.hba1c.trim()) missing.push("HBA1C");
    if (!form.gdp.trim()) missing.push("Gula Darah Puasa (GDP)");
    if (!sistol.trim() || !diastol.trim()) missing.push("Tekanan Darah (Sistol & Diastol)");
    if (!checkupDate) missing.push("Checkup berikutnya");

    if (missing.length > 0) {
      setValidationError(missing);
      return;
    }

    setValidationError(null);

    const payload = {
      patient_id: idPasien,
      conditions: Object.keys(checked).filter((k) => checked[k]),
      hba1c: form.hba1c,
      fasting_blood_glucose: form.gdp,
      glucose_random: form.gds,
      two_hour_postprandial_glucose: form.gd2pp,
      complications: form.komplikasi,
      blood_pressure_systolic: sistol,
      blood_pressure_diastolic: diastol,
      sgot: form.sgot,
      sgpt: form.sgpt,
      ureum: form.ureum,
      creatinine: form.kreatinin,
      next_checkup_date: checkupDate,
    };

    console.log("payload siap dikirim:", payload);
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("mealplan-user");
    router.replace("/login");
  };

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

      {/* Validation popup */}
      {validationError && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/30 px-4">
          <div className="w-full max-w-[430px] rounded-[20px] bg-white px-7 py-6 shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ffe0e0] text-[#ec4949]">
                <span className="text-[22px] font-bold">!</span>
              </div>
              <h2 className="font-['Poppins',sans-serif] text-[21px] font-semibold text-[#001c37]">Belum Lengkap</h2>
            </div>

            <div className="mt-5 ml-[64px]">
              <p className="font-['Poppins',sans-serif] text-[14px] leading-6 text-[#596579]">Mohon lengkapi field berikut sebelum menyimpan:</p>
              <ul className="mt-2 list-disc list-inside font-['Poppins',sans-serif] text-[14px] leading-6 text-[#596579]">
                {validationError.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setValidationError(null)}
                className="rounded-[9px] bg-[#4169b1] px-5 py-2.5 font-['Poppins',sans-serif] text-[14px] font-semibold text-white transition-colors hover:bg-[#345796] cursor-pointer"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top bar / Header */}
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

      {/* Page title & Subtitle */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-2 w-full">
        <h1 className="font-['Poppins',sans-serif] font-semibold italic text-2xl sm:text-3xl md:text-4xl leading-tight text-[#001c37]">Asesmen Kondisi &nbsp;- Pasien {patient?.patient_name || "..."}</h1>
        <p className="font-['Poppins',sans-serif] font-normal text-xs sm:text-sm text-black mt-2 max-w-2xl">Tinjau identitas, catat profil kesehatan dan hasil laboratorium pasien sebagai dasar rekomendasi makanan.</p>
      </div>

      {/* Stepper */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-6 w-full">
        <StepperRow />
      </div>

      {/* Main card container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="bg-white rounded-[24px] sm:rounded-[32px] shadow-sm border border-gray-100 p-5 sm:p-8 md:p-12">
          {/* Kondisi Pasien */}
          <section className="mb-10">
            <h2 className="font-['Poppins',sans-serif] font-semibold text-lg sm:text-xl text-[#001c37] mb-6">Kondisi Pasien</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 bg-[#fafaff] p-4 sm:p-6 rounded-2xl border border-gray-100">
              {condisiOptions.map((opt) => (
                <CheckboxItem key={opt.id} label={opt.label} checked={!!checked[opt.id]} onChange={() => toggle(opt.id)} />
              ))}
            </div>
          </section>

          {/* Form fields 2 Columns Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left column */}
            <div className="flex flex-col gap-6">
              <FormField label="HBA1C" required placeholder="Contoh: 7.2" value={form.hba1c} onChange={setField("hba1c")} error={submitAttempted && !form.hba1c.trim()} />
              <FormField label="Gula Darah Puasa (GDP)" required placeholder="Contoh: 126" value={form.gdp} onChange={setField("gdp")} error={submitAttempted && !form.gdp.trim()} />
              <FormField label="Glukosa Darah Sewaktu (GDS)" placeholder="Contoh: 180" value={form.gds} onChange={setField("gds")} />
              <FormField label="Gula Darah 2 Jam Post Prandial (GD2PP)" placeholder="Contoh: 160" value={form.gd2pp} onChange={setField("gd2pp")} />
              <FormField label="Komplikasi" placeholder="Contoh: Neuropati, Retinopati" tall value={form.komplikasi} onChange={setField("komplikasi")} />
              <BloodPressureField sistol={sistol} diastol={diastol} onChangeSistol={setSistol} onChangeDiastol={setDiastol} error={submitAttempted && (!sistol.trim() || !diastol.trim())} />
            </div>

            {/* Right column — Lab values with yellow card */}
            <div className="flex flex-col">
              <label className="font-['Poppins',sans-serif] font-medium text-sm sm:text-base text-black mb-2">Parameter Pendukung (Lab)</label>
              <div className="rounded-[16px] sm:rounded-[20px] border-2 border-dashed border-[#b78e05] bg-[#fffdf4] p-5 sm:p-6 flex flex-col gap-6 h-full justify-between">
                <FormField label="SGOT" yellow placeholder="Contoh: 25" value={form.sgot} onChange={setField("sgot")} />
                <FormField label="SGPT" yellow placeholder="Contoh: 30" value={form.sgpt} onChange={setField("sgpt")} />
                <FormField label="Ureum" yellow placeholder="Contoh: 20" value={form.ureum} onChange={setField("ureum")} />
                <FormField label="Kreatinin" yellow placeholder="Contoh: 1.1" value={form.kreatinin} onChange={setField("kreatinin")} />
              </div>
            </div>
          </div>

          {/* Checkup date */}
          <div className="mt-8 max-w-sm w-full">
            <label className="font-['Poppins',sans-serif] font-medium text-sm sm:text-base text-black mb-2 block">Jadwal Kontrol</label>
            <CheckupDateField value={checkupDate} onChange={setCheckupDate} error={submitAttempted && !checkupDate} />
          </div>

          {/* Footer buttons */}
          <div className="flex items-center justify-between mt-10 sm:mt-12 pt-6 border-t border-gray-100 flex-wrap gap-4">
            <button
              type="button"
              onClick={() => router.push(`/rekomendasi-menu/${idPasien}/asesmen-kesehatan/profil-kesehatan`)}
              className="h-11 px-6 sm:px-8 rounded-[10px] border-[3px] border-[#c7c7c7] bg-[#f3f3f3] font-['Poppins',sans-serif] font-medium text-sm sm:text-base text-[#9a9a9a] hover:bg-[#e8e8e8] transition-colors cursor-pointer shadow-sm w-full sm:w-auto text-center"
            >
              PREVIOUS
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="h-11 px-6 sm:px-8 rounded-[10px] border-[3px] border-[#c6dcff] bg-[#e7f1ff] font-['Poppins',sans-serif] font-medium text-sm sm:text-base text-[#4f7aba] hover:bg-[#d6e8ff] transition-colors cursor-pointer shadow-sm w-full sm:w-auto text-center"
            >
              Simpan &amp; Generate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
