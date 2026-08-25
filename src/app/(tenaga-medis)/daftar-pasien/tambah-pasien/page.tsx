"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Save, RefreshCw, ChevronDown, ArrowLeft, CheckCircle2, AlertCircle, X, User, Menu } from "lucide-react";

type FormData = {
  namaLengkap: string;
  tanggalLahir: string;
  jenisKelamin: string;
  whatsapp: string;
  profesi: string;
  alergi: string;
  alamat: string;
};

const EMPTY_FORM: FormData = {
  namaLengkap: "",
  tanggalLahir: "",
  jenisKelamin: "",
  whatsapp: "",
  profesi: "",
  alergi: "",
  alamat: "",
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

function calculateAge(dateString: string): string {
  if (!dateString) return "-";
  const today = new Date();
  const birth = new Date(dateString);
  if (isNaN(birth.getTime())) return "-";
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age >= 0 ? String(age) : "-";
}

function GenderDropdown({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const options = ["Perempuan", "Laki - Laki"];
  const label = value || "Pilih jenis kelamin";

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full h-12 flex items-center justify-between px-4 rounded-xl border bg-white font-poppins text-sm transition-all shadow-xs ${
          value ? "text-gray-800 border-gray-300 font-medium" : "text-gray-400 border-gray-200"
        } focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 cursor-pointer`}
      >
        <span>{label}</span>
        <ChevronDown size={18} className={`text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute z-20 top-[calc(100%+6px)] left-0 w-full rounded-xl overflow-hidden shadow-lg border border-gray-100 bg-white py-1">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
              className="w-full h-11 flex items-center px-4 text-gray-700 font-poppins text-sm hover:bg-blue-50/60 hover:text-blue-600 transition-colors cursor-pointer"
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function InputField({ placeholder, value, onChange, type = "text" }: { placeholder: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-gray-800 font-poppins text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all shadow-xs"
    />
  );
}

function TextareaField({ placeholder, value, onChange, rows = 3 }: { placeholder: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 font-poppins text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all resize-none shadow-xs"
    />
  );
}

function FieldLabel({ children, required }: { children: string; required?: boolean }) {
  return (
    <label className="font-poppins font-medium text-xs uppercase tracking-wider text-gray-500 mb-1.5 block">
      {children} {required && <span className="text-red-500">*</span>}
    </label>
  );
}

export default function TambahPasienBaru() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("mealplan-user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  function set(field: keyof FormData) {
    return (value: string) => setForm((f) => ({ ...f, [field]: value }));
  }

  function handleReset() {
    setForm(EMPTY_FORM);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();

    const requiredFields = [
      { value: form.namaLengkap, label: "Nama lengkap" },
      { value: form.tanggalLahir, label: "Tanggal lahir" },
      { value: form.jenisKelamin, label: "Jenis kelamin" },
      { value: form.whatsapp, label: "WhatsApp" },
      { value: form.profesi, label: "Profesi" },
      { value: form.alergi, label: "Alergi / pantangan" },
      { value: form.alamat, label: "Alamat" },
    ];

    const emptyFields = requiredFields.filter((field) => !field.value.trim()).map((field) => field.label);

    if (emptyFields.length > 0) {
      setNotification({
        type: "error",
        message: `Mohon lengkapi data berikut:\n${emptyFields.map((field) => `• ${field}`).join("\n")}`,
      });
      return;
    }

    try {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        setNotification({
          type: "error",
          message: "Sesi login tidak ditemukan. Silakan login kembali.",
        });
        return;
      }

      const genderMap: Record<string, string> = {
        Perempuan: "FEMALE",
        "Laki - Laki": "MALE",
      };

      const patientsResponse = await fetch("http://localhost:7000/api/patients", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const patientsResult = await patientsResponse.json();

      if (!patientsResponse.ok) {
        setNotification({
          type: "error",
          message: patientsResult.message || "Gagal mengambil data pasien sebelumnya.",
        });
        return;
      }

      const patients = patientsResult.data || [];

      const medicalRecordNumbers = patients
        .map((patient: any) => {
          const value = patient.medical_record_number;
          if (!value) return 0;
          const match = String(value).match(/\d+$/);
          return match ? Number(match[0]) : 0;
        })
        .filter((number: number) => number > 0);

      const nextNumber = medicalRecordNumbers.length > 0 ? Math.max(...medicalRecordNumbers) + 1 : 1;
      const medicalRecordNumber = `RM-${String(nextNumber).padStart(3, "0")}`;

      const payload = {
        medical_record_number: medicalRecordNumber,
        patient_name: form.namaLengkap.trim(),
        birth_date: form.tanggalLahir,
        age: age === "-" ? null : Number(age),
        gender: genderMap[form.jenisKelamin],
        whatsapp_number: form.whatsapp.trim(),
        occupation: form.profesi.trim(),
        address: form.alamat.trim(),
        allergies: form.alergi
          ? form.alergi
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean)
          : [],
      };

      const response = await fetch("http://localhost:7000/api/patients", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        setNotification({
          type: "error",
          message: result.message || "Gagal menambahkan pasien.",
        });
        return;
      }

      setNotification({
        type: "success",
        message: `Pasien berhasil ditambahkan!\nNo. Rekam Medis: ${medicalRecordNumber}`,
      });

      setForm(EMPTY_FORM);
    } catch (error) {
      console.error("Create patient error:", error);
      setNotification({
        type: "error",
        message: "Tidak dapat terhubung ke server.",
      });
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("mealplan-user");
    router.replace("/login");
  };

  const age = calculateAge(form.tanggalLahir);

  return (
    <div className="min-h-screen w-full relative flex flex-col bg-[#f9f9ff] overflow-x-hidden" style={{ fontFamily: "'Poppins', sans-serif" }}>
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

      {/* Notification Popup Modal */}
      {notification && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-xs px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-gray-100">
            <div className="flex items-start gap-4">
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${notification.type === "success" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}>
                {notification.type === "success" ? <CheckCircle2 size={26} /> : <AlertCircle size={26} />}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-gray-900">{notification.type === "success" ? "Berhasil Disimpan" : "Data Belum Lengkap"}</h3>
                <p className="text-sm text-gray-600 mt-1 whitespace-pre-line leading-relaxed">{notification.message}</p>
              </div>
              <button onClick={() => setNotification(null)} className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
                <X size={20} />
              </button>
            </div>
            <div className="mt-6 flex justify-end">
              <button type="button" onClick={() => setNotification(null)} className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold text-sm text-white transition-colors shadow-xs cursor-pointer">
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <header className="w-full flex justify-between items-center px-4 sm:px-8 pt-6 pb-2 max-w-5xl mx-auto">
        <div className="flex items-center gap-3">
          {/* Tombol Hamburger Mobile */}
          <button onClick={() => setMobileMenuOpen(true)} className="p-2.5 bg-white rounded-xl shadow-xs border border-gray-200 md:hidden text-gray-700 hover:bg-gray-50 transition-colors shrink-0 cursor-pointer">
            <Menu size={20} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-800 leading-tight">{user?.full_name || user?.username || "Annisa Wijaya"}</p>
            <p className="text-xs text-gray-500 leading-tight">Perawat Puskesmas Halimun</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border border-gray-300 shrink-0">
            <User className="w-6 h-6 text-gray-500" />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="px-4 sm:px-8 pb-12 max-w-5xl mx-auto w-full min-w-0">
        {/* Tombol Keluar / Kembali standar */}
        <div className="mb-4">
          <button type="button" onClick={() => router.push("/daftar-pasien")} className="flex items-center gap-2 font-['Poppins',sans-serif] font-medium text-base text-black hover:opacity-70 transition-opacity cursor-pointer">
            <span className="flex items-center justify-center bg-white rounded-full w-10 h-8 shadow-sm border border-gray-200">
              <ArrowLeft size={18} />
            </span>
            Keluar
          </button>
        </div>

        {/* Page header */}
        <div className="mb-6 mt-2">
          <h1 className="text-xl sm:text-2xl font-bold text-[#1e293b] italic">Tambah Pasien Baru</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">Masukkan informasi pasien baru dengan lengkap dan benar.</p>
        </div>

        {/* Card Form */}
        <div className="bg-white rounded-2xl p-4 sm:p-8 shadow-sm border border-gray-200 w-full">
          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Kolom Kiri */}
              <div className="space-y-5">
                <div>
                  <FieldLabel required>Nama lengkap</FieldLabel>
                  <InputField placeholder="Contoh: Andi Saputra" value={form.namaLengkap} onChange={set("namaLengkap")} />
                </div>

                <div>
                  <FieldLabel required>Tanggal lahir</FieldLabel>
                  <input
                    type="date"
                    value={form.tanggalLahir}
                    onChange={(e) => set("tanggalLahir")(e.target.value)}
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-gray-800 font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all shadow-xs"
                    style={{ colorScheme: "light" }}
                  />
                </div>

                <div>
                  <FieldLabel>Usia (tahun)</FieldLabel>
                  <div className="w-full h-12 flex items-center px-4 rounded-xl border border-blue-100 bg-blue-50/50 text-blue-900 font-semibold text-sm">{age}</div>
                </div>

                <div>
                  <FieldLabel required>Jenis kelamin</FieldLabel>
                  <GenderDropdown value={form.jenisKelamin} onChange={set("jenisKelamin")} />
                </div>
              </div>

              {/* Kolom Kanan */}
              <div className="space-y-5">
                <div>
                  <FieldLabel required>WhatsApp</FieldLabel>
                  <InputField placeholder="08xxxxxxxxxx" value={form.whatsapp} onChange={set("whatsapp")} type="tel" />
                </div>

                <div>
                  <FieldLabel required>Profesi</FieldLabel>
                  <InputField placeholder="Contoh: Guru" value={form.profesi} onChange={set("profesi")} />
                </div>

                <div>
                  <FieldLabel required>Alergi / pantangan</FieldLabel>
                  <TextareaField placeholder="Contoh: alergi udang, pantang gorengan" value={form.alergi} onChange={set("alergi")} rows={3} />
                </div>
              </div>
            </div>

            {/* Input Alamat Full Width */}
            <div>
              <FieldLabel required>Alamat</FieldLabel>
              <TextareaField placeholder="Contoh: Jl. Melati No. 12, Tangerang" value={form.alamat} onChange={set("alamat")} rows={3} />
            </div>

            {/* Tombol Aksi */}
            <div className="pt-6 border-t border-gray-100 flex items-center justify-end gap-3 flex-wrap">
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center gap-2 h-11 px-5 rounded-xl border border-gray-200 bg-gray-50 text-gray-600 font-medium text-sm hover:bg-gray-100 transition-colors cursor-pointer w-full sm:w-auto justify-center"
              >
                <RefreshCw size={16} />
                Kosongkan Form
              </button>
              <button type="submit" className="flex items-center gap-2 h-11 px-6 rounded-xl bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 transition-colors shadow-sm cursor-pointer w-full sm:w-auto justify-center">
                <Save size={16} />
                Simpan Data
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
