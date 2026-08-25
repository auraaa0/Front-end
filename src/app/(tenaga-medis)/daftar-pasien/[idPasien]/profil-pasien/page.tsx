"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Eye, Plus, User, Search, ArrowLeft, Menu, X } from "lucide-react";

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

function StatusBadge({ category }: { category: string }) {
  let bg = "#70cd52";
  let border = "#35791e";
  let label = category || "Normal";

  const lower = label.toLowerCase();
  if (lower.includes("tidak terkontrol") || lower.includes("diabetes")) {
    bg = "#ff8686";
    border = "#550a0a";
  } else if (lower.includes("pre")) {
    bg = "#ff97de";
    border = "#8e0061";
  } else if (lower.includes("terkontrol")) {
    bg = "#ffb486";
    border = "#5f2d0f";
  }

  return (
    <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-white text-[11px] font-semibold whitespace-nowrap border" style={{ backgroundColor: bg, borderColor: border }}>
      {label}
    </span>
  );
}

export default function App() {
  const router = useRouter();
  const params = useParams();
  const idPasien = params.idPasien;

  const [patient, setPatient] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"konsumsi" | "asesmen">("konsumsi");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [form, setForm] = useState({
    birth_date: "",
    whatsapp_number: "",
    occupation: "",
    allergies: "",
    address: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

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

  const fetchPatient = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        console.error("Token tidak ditemukan");
        return;
      }

      const response = await fetch(`http://localhost:7000/api/patients/${idPasien}`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      const result = await response.json();

      if (!response.ok) {
        console.error("Gagal mengambil pasien:", result);
        return;
      }

      const data = result.data;
      setPatient(data);

      let formattedAllergies = "";
      if (Array.isArray(data.allergies)) {
        formattedAllergies = data.allergies
          .map((item: any) => (typeof item === "string" ? item : item.allergy_name || ""))
          .filter(Boolean)
          .join(", ");
      }

      setForm({
        birth_date: data.birth_date ? data.birth_date.slice(0, 10) : "",
        whatsapp_number: data.whatsapp_number || "",
        occupation: data.occupation || "",
        allergies: formattedAllergies,
        address: data.address || "",
      });
    } catch (error) {
      console.error("Fetch patient error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (idPasien) {
      fetchPatient();
      fetchCurrentUser();
    }
  }, [idPasien]);

  const handleEditClick = () => {
    if (!isEditing) {
      setIsEditing(true);
      return;
    }
    handleUpdate();
  };

  const handleCancel = () => {
    setIsEditing(false);
    let formattedAllergies = "";
    if (Array.isArray(patient?.allergies)) {
      formattedAllergies = patient.allergies
        .map((item: any) => (typeof item === "string" ? item : item.allergy_name || ""))
        .filter(Boolean)
        .join(", ");
    }
    setForm({
      birth_date: patient?.birth_date ? patient.birth_date.slice(0, 10) : "",
      whatsapp_number: patient?.whatsapp_number || "",
      occupation: patient?.occupation || "",
      allergies: formattedAllergies,
      address: patient?.address || "",
    });
  };

  const handleUpdate = async () => {
    try {
      setIsSaving(true);
      const token = localStorage.getItem("accessToken");

      if (!token) {
        setNotification({
          type: "error",
          message: "Sesi login tidak ditemukan. Silakan login kembali.",
        });
        return;
      }

      const payload = {
        birth_date: form.birth_date,
        whatsapp_number: form.whatsapp_number.trim(),
        occupation: form.occupation.trim(),
        address: form.address.trim(),
        allergies: form.allergies
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      };

      const response = await fetch(`http://localhost:7000/api/patients/${idPasien}`, {
        method: "PUT",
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
          message: result.message || "Gagal mengupdate data pasien.",
        });
        return;
      }

      setPatient(result.data);
      setIsEditing(false);

      let updatedAllergies = "";
      if (Array.isArray(result.data.allergies)) {
        updatedAllergies = result.data.allergies
          .map((item: any) => (typeof item === "string" ? item : item.allergy_name || ""))
          .filter(Boolean)
          .join(", ");
      }
      setForm((prev) => ({ ...prev, allergies: updatedAllergies }));

      setNotification({
        type: "success",
        message: "Data pasien berhasil diperbarui.",
      });
    } catch (error) {
      console.error("Update patient error:", error);
      setNotification({
        type: "error",
        message: "Tidak dapat terhubung ke server.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("mealplan-user");
    router.replace("/login");
  };

  const inputClass = (editable: boolean) => `w-full rounded-lg border px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300 ${editable ? "border-blue-300 bg-white" : "border-gray-200 bg-gray-50"}`;

  const assessments = patient?.health_assessments || [];
  const consumptionHistory = patient?.meal_plans || patient?.consumption_logs || [];

  return (
    <div className="min-h-screen flex w-full relative overflow-x-hidden" style={{ background: "#f9f9ff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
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

      {/* Notification Popup */}
      {notification && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/30 px-4">
          <div className="w-full max-w-[430px] rounded-[20px] bg-white px-7 py-6 shadow-2xl">
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${notification.type === "success" ? "bg-green-100 text-green-600" : "bg-[#ffe0e0] text-[#ec4949]"}`}>
                <span className="text-[22px] font-bold">{notification.type === "success" ? "✓" : "!"}</span>
              </div>
              <h2 className="font-poppins text-[21px] font-semibold text-[#001c37]">{notification.type === "success" ? "Berhasil" : "Gagal"}</h2>
            </div>

            <div className="mt-5 ml-[64px]">
              <p className="font-poppins text-[14px] leading-6 text-[#596579] whitespace-pre-line">{notification.message}</p>
            </div>

            <div className="mt-6 flex justify-end">
              <button type="button" onClick={() => setNotification(null)} className="rounded-[9px] bg-[#4169b1] px-5 py-2.5 font-poppins text-[14px] font-semibold text-white transition-colors hover:bg-[#345796] cursor-pointer">
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 flex flex-col px-4 sm:px-6 md:px-8 py-4 sm:py-6 max-w-5xl mx-auto w-full min-w-0">
        {/* Top Nav & Hamburger */}
        <header className="w-full flex justify-between items-center mb-4 bg-transparent">
          <button onClick={() => setMobileMenuOpen(true)} className="p-2.5 bg-white rounded-xl shadow-xs border border-gray-200 md:hidden text-gray-700 hover:bg-gray-50 transition-colors shrink-0 cursor-pointer">
            <Menu size={20} />
          </button>

          <div className="flex items-center gap-3 ml-auto">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-800 leading-tight">{currentUser?.full_name || currentUser?.username || "Memuat..."}</p>
              <p className="text-xs text-gray-500 leading-tight">{currentUser?.tenant?.tenant_name || "Puskesmas"}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border border-gray-300 shrink-0">
              <User className="w-6 h-6 text-gray-500" />
            </div>
          </div>
        </header>

        {/* Tombol Kembali ke Daftar Pasien */}
        <div className="mb-4">
          <button
            type="button"
            onClick={() => router.push("/daftar-pasien")}
            className="flex items-center gap-2 font-['Poppins',sans-serif] font-medium text-sm sm:text-base text-black hover:opacity-75 transition-opacity cursor-pointer bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-xs w-fit"
          >
            <ArrowLeft size={18} />
            <span>Kembali</span>
          </button>
        </div>

        {/* Patient Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-white/60 p-4 sm:p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-6">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-blue-500 font-bold text-lg sm:text-xl flex-shrink-0" style={{ background: "#dbeafe" }}>
                {patient?.patient_name
                  ? patient.patient_name
                      .split(" ")
                      .map((word: string) => word[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()
                  : "..."}
              </div>
              <div className="flex flex-col gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-blue-600 leading-tight">{patient?.patient_name || "Memuat..."}</h1>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: "#f87171" }}>
                    Diabetes Tidak Terkontrol
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: "#374151" }}>
                    {patient?.gender === "MALE" ? "Laki - Laki" : "Perempuan"}
                  </span>
                </div>
                <button
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity mt-1 cursor-pointer"
                  onClick={() => {
                    if (!patient?.whatsapp_number) return;
                    const phone = patient.whatsapp_number.replace(/^0/, "62");
                    window.open(`https://wa.me/${phone}`, "_blank");
                  }}
                >
                  <img src="/images/whatsapp.png" alt="WhatsApp" className="w-[24px] h-[24px] sm:w-[28px] sm:h-[28px] object-contain" />
                  <span className="text-[14px] sm:text-[16px] font-medium text-black">Hubungi Pasien</span>
                </button>
              </div>
            </div>

            {/* Tombol Edit / Simpan */}
            <div className="flex items-center gap-2 self-end sm:self-auto flex-shrink-0">
              {isEditing && (
                <button type="button" onClick={handleCancel} disabled={isSaving} className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 border border-gray-300 hover:bg-gray-50 disabled:opacity-50 cursor-pointer">
                  Batal
                </button>
              )}
              <button type="button" onClick={handleEditClick} disabled={isSaving} className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 cursor-pointer">
                {isSaving ? "Menyimpan..." : isEditing ? "Simpan" : "Edit"}
              </button>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4">
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1 font-normal">Tanggal lahir</label>
                {isEditing ? (
                  <input type="date" value={form.birth_date} onChange={(e) => setForm({ ...form, birth_date: e.target.value })} className={inputClass(true)} />
                ) : (
                  <div className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700">{patient?.birth_date ? new Date(patient.birth_date).toLocaleDateString("id-ID") : "-"}</div>
                )}
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1 font-normal">Usia (tahun)</label>
                <div className="w-full rounded-lg px-3 py-2 text-sm text-gray-700" style={{ background: "#dbeafe", border: "1px solid #bfdbfe" }}>
                  {patient?.age ?? "-"}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1 font-normal">Alergi / pantangan *</label>
                <input type="text" value={form.allergies} readOnly={!isEditing} onChange={(e) => setForm({ ...form, allergies: e.target.value })} placeholder="pisahkan dengan koma" className={inputClass(isEditing)} />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1 font-normal">Alamat *</label>
                <input type="text" value={form.address} readOnly={!isEditing} onChange={(e) => setForm({ ...form, address: e.target.value })} className={inputClass(isEditing)} />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1 font-normal">Profesi *</label>
                <input type="text" value={form.occupation} readOnly={!isEditing} onChange={(e) => setForm({ ...form, occupation: e.target.value })} className={inputClass(isEditing)} />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1 font-normal">WhatsApp *</label>
                <input type="text" value={form.whatsapp_number} readOnly={!isEditing} onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })} className={inputClass(isEditing)} />
              </div>
            </div>
          </div>

          <div className="flex justify-end mt-6">
            <button
              type="button"
              onClick={() => router.push(`/daftar-pasien/${idPasien}/tambah-konsumsi`)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-blue-600 border-2 border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer w-full sm:w-auto justify-center"
            >
              <Plus className="w-4 h-4" />
              Tambah Riwayat Konsumsi
            </button>
          </div>
        </div>

        {/* Tab Switcher Buttons */}
        <div className="flex items-center gap-2 sm:gap-4 mb-6 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab("konsumsi")}
            className={`px-5 py-2 rounded-xl text-base sm:text-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "konsumsi" ? "bg-[#cbdceb] text-[#1e3a8a] shadow-sm" : "bg-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            Riwayat Konsumsi
          </button>
          <button
            onClick={() => setActiveTab("asesmen")}
            className={`px-5 py-2 rounded-xl text-base sm:text-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "asesmen" ? "bg-[#cbdceb] text-[#1e3a8a] shadow-sm" : "bg-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            Riwayat Asesmen
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <div className="relative max-w-xs w-full">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Cari rekam medis"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white rounded-full border border-gray-300 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-sm"
            />
          </div>
        </div>

        {/* Dynamic Content Based on Active Tab */}
        {activeTab === "konsumsi" ? (
          <div className="bg-white rounded-2xl shadow-sm border border-white/60 overflow-hidden">
            <div className="overflow-x-auto w-full">
              <table className="w-full text-sm min-w-[700px]">
                <thead>
                  <tr style={{ background: "#dbeafe" }}>
                    <th className="px-6 py-3 text-center font-semibold text-gray-700 w-16">No</th>
                    <th className="px-6 py-3 text-center font-semibold text-gray-700">Meal Plan</th>
                    <th className="px-6 py-3 text-center font-semibold text-gray-700">Tanggal Mulai</th>
                    <th className="px-6 py-3 text-center font-semibold text-gray-700">Tanggal Berakhir</th>
                    <th className="px-6 py-3 text-center font-semibold text-gray-700">Perulangan MP</th>
                    <th className="px-6 py-3 text-center font-semibold text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-gray-400">
                        Memuat riwayat konsumsi...
                      </td>
                    </tr>
                  ) : consumptionHistory.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-16 text-center text-gray-500">
                        Belum terdapat riwayat konsumsi untuk pasien ini.
                      </td>
                    </tr>
                  ) : (
                    consumptionHistory.map((row: any, i: number) => (
                      <tr key={row.id || i} className="border-t border-gray-100 hover:bg-blue-50/40 transition-colors">
                        <td className="px-6 py-3.5 text-center text-gray-700">{i + 1}</td>
                        <td className="px-6 py-3.5 text-center text-gray-700">{row.meal_plan_name || row.mealPlan || "-"}</td>
                        <td className="px-6 py-3.5 text-center text-gray-700">{row.start_date ? new Date(row.start_date).toLocaleDateString("id-ID") : row.tanggalMulai || "-"}</td>
                        <td className="px-6 py-3.5 text-center text-gray-700">{row.end_date ? new Date(row.end_date).toLocaleDateString("id-ID") : row.tanggalBerakhir || "-"}</td>
                        <td className="px-6 py-3.5 text-center text-gray-700">{row.repetition || row.perulangan || "-"}</td>
                        <td className="px-6 py-3.5 text-center">
                          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-300 text-blue-600 text-xs font-medium hover:bg-blue-50 transition-colors cursor-pointer">
                            <Eye className="w-3.5 h-3.5" />
                            Lihat Riwayat
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-white/60 overflow-hidden">
            <div className="overflow-x-auto w-full">
              <table className="w-full text-sm min-w-[950px]">
                <thead>
                  <tr style={{ background: "#dbeafe" }}>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">Tanggal Asesmen</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">BMI</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">GDP</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">HBA1c</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">Tekanan Darah</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">Kategori</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">Checkup Berikutnya</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">Rekam Medis</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-gray-400">
                        Memuat data asesmen...
                      </td>
                    </tr>
                  ) : assessments.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-16 text-center">
                        <p className="text-gray-800 font-bold text-lg mb-4">belum terdapat data kesehatan</p>
                        <button
                          type="button"
                          onClick={() => router.push(`/rekomendasi-menu/${idPasien}/asesmen-kesehatan/identitas-pasien`)}
                          className="px-6 py-3 rounded-xl font-semibold text-gray-800 bg-[#fef08a] hover:bg-yellow-200 transition-colors shadow-sm inline-flex items-center gap-2 cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                          Mulai Asesmen Pasien
                        </button>
                      </td>
                    </tr>
                  ) : (
                    assessments.map((item: any, idx: number) => {
                      const assessDate = item.assessment_date
                        ? new Date(item.assessment_date).toLocaleDateString("id-ID", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "-";
                      const nextCheckup = item.next_checkup_date
                        ? new Date(item.next_checkup_date).toLocaleDateString("id-ID", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "-";
                      const bp =
                        item.systolic_pressure && item.diastol_pressure
                          ? `${item.systolic_pressure}/${item.diastol_pressure}`
                          : item.systolic_pressure && item.diastolic_pressure
                            ? `${item.systolic_pressure}/${item.diastolic_pressure}`
                            : "-";
                      const category = item.blood_sugar_classification?.category || "Normal";
                      const gdp = item.lab_result?.fasting_blood_glucose ?? "-";
                      const hba1c = item.lab_result?.hba1c ?? "-";

                      return (
                        <tr key={item.assessment_id || idx} className="border-t border-gray-100 hover:bg-blue-50/45 transition-colors">
                          <td className="px-4 py-3.5 text-center text-gray-700 font-medium">{assessDate}</td>
                          <td className="px-4 py-3.5 text-center text-gray-700">{item.bmi ? Number(item.bmi).toFixed(1) : "-"}</td>
                          <td className="px-4 py-3.5 text-center text-gray-700">{gdp}</td>
                          <td className="px-4 py-3.5 text-center text-gray-700">{hba1c}</td>
                          <td className="px-4 py-3.5 text-center text-gray-700">{bp}</td>
                          <td className="px-4 py-3.5 text-center">
                            <StatusBadge category={category} />
                          </td>
                          <td className="px-4 py-3.5 text-center text-gray-700">{nextCheckup}</td>
                          <td className="px-4 py-3.5 text-center text-gray-700 font-medium">{patient?.medical_record_number || "-"}</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
