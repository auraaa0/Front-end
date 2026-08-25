"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { User, ChevronLeft, ChevronRight, Save, HelpCircle, XCircle, ArrowLeft, CheckCheck, SquareCheck, Menu, X } from "lucide-react";

// Struktur data tanggal per minggu sesuai desain
const weeksData: { [key: number]: { weekLabel: string; days: { dateStr: string; dayNum: number }[] } } = {
  1: {
    weekLabel: "Minggu ke-1 dari 3",
    days: [
      { dateStr: "10/5/26", dayNum: 1 },
      { dateStr: "11/5/26", dayNum: 2 },
      { dateStr: "12/5/26", dayNum: 3 },
      { dateStr: "13/5/26", dayNum: 4 },
      { dateStr: "14/5/26", dayNum: 5 },
      { dateStr: "15/5/26", dayNum: 6 },
      { dateStr: "16/5/26", dayNum: 7 },
    ],
  },
  2: {
    weekLabel: "Minggu ke-2 dari 3",
    days: [
      { dateStr: "17/5/26", dayNum: 8 },
      { dateStr: "18/5/26", dayNum: 9 },
      { dateStr: "19/5/26", dayNum: 10 },
      { dateStr: "20/5/26", dayNum: 11 },
      { dateStr: "21/5/26", dayNum: 12 },
      { dateStr: "22/5/26", dayNum: 13 },
      { dateStr: "23/5/26", dayNum: 14 },
    ],
  },
  3: {
    weekLabel: "Minggu ke-3 dari 3",
    days: [
      { dateStr: "24/5/26", dayNum: 15 },
      { dateStr: "25/5/26", dayNum: 16 },
      { dateStr: "26/5/26", dayNum: 17 },
      { dateStr: "27/5/26", dayNum: 18 },
      { dateStr: "28/5/26", dayNum: 19 },
      { dateStr: "29/5/26", dayNum: 20 },
      { dateStr: "30/5/26", dayNum: 21 },
    ],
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

type MealCategory = "sarapan" | "snackPagi" | "makanSiang" | "snackSore" | "makanMalam";

interface MealDetail {
  foodText: string;
  isAccordingToMealPlan: boolean;
  status: "normal" | "lupa" | "tidak_makan";
}

export default function TambahRiwayatKonsumsiPage() {
  const params = useParams();
  const router = useRouter();
  const idPasien = params.idPasien;

  const [patient, setPatient] = useState<any>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // State navigasi minggu dan hari aktif
  const [currentWeek, setCurrentWeek] = useState<number>(1);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);

  // State penyimpanan data input makanan per hari (Key: "week-dayIndex")
  const [dailyMeals, setDailyMeals] = useState<{ [key: string]: Record<MealCategory, MealDetail> }>({});

  const currentKey = `${currentWeek}-${selectedDayIndex}`;

  const mealCards: { key: MealCategory; title: string }[] = [
    { key: "sarapan", title: "Sarapan" },
    { key: "snackPagi", title: "Snack Pagi" },
    { key: "makanSiang", title: "Makan Siang" },
    { key: "snackSore", title: "Snack Sore" },
    { key: "makanMalam", title: "Makan Malam" },
  ];

  // Ambil data user login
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

  // Ambil data pasien berdasarkan idPasien
  const fetchPatient = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) return;

      const response = await fetch(`http://localhost:7000/api/patients/${idPasien}`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      const result = await response.json();
      if (response.ok) {
        setPatient(result.data);
      }
    } catch (error) {
      console.error("Gagal mengambil data pasien:", error);
    }
  };

  useEffect(() => {
    if (idPasien) {
      fetchCurrentUser();
      fetchPatient();
    }
  }, [idPasien]);

  // Ambil data hari aktif atau inisialisasi default
  const activeMealData: Record<MealCategory, MealDetail> = dailyMeals[currentKey] || {
    sarapan: { foodText: "", isAccordingToMealPlan: false, status: "normal" },
    snackPagi: { foodText: "", isAccordingToMealPlan: false, status: "normal" },
    makanSiang: { foodText: "", isAccordingToMealPlan: false, status: "normal" },
    snackSore: { foodText: "", isAccordingToMealPlan: false, status: "normal" },
    makanMalam: { foodText: "", isAccordingToMealPlan: false, status: "normal" },
  };

  const handleFieldChange = (category: MealCategory, field: keyof MealDetail, value: any) => {
    const updatedCategory = { ...activeMealData[category], [field]: value };

    if (field === "status") {
      if (value === "lupa") updatedCategory.foodText = "Pasien Lupa Mencatat";
      if (value === "tidak_makan") updatedCategory.foodText = "Pasien Tidak Makan";
      if (value === "normal" && (updatedCategory.foodText === "Pasien Lupa Mencatat" || updatedCategory.foodText === "Pasien Tidak Makan")) {
        updatedCategory.foodText = "";
      }
    }

    setDailyMeals({
      ...dailyMeals,
      [currentKey]: {
        ...activeMealData,
        [category]: updatedCategory,
      },
    });
  };

  // Cek apakah semua checklist di hari aktif sudah tercentang
  const isAllChecked = mealCards.every((m) => activeMealData[m.key]?.isAccordingToMealPlan);

  // Fungsi toggle checklist all untuk hari aktif
  const handleToggleChecklistAll = () => {
    const targetState = !isAllChecked;
    const updatedMeals = { ...activeMealData };

    mealCards.forEach((m) => {
      updatedMeals[m.key] = {
        ...updatedMeals[m.key],
        isAccordingToMealPlan: targetState,
      };
    });

    setDailyMeals({
      ...dailyMeals,
      [currentKey]: updatedMeals,
    });
  };

  const handlePrevWeek = () => {
    if (currentWeek > 1) {
      setCurrentWeek(currentWeek - 1);
      setSelectedDayIndex(0);
    }
  };

  const handleNextWeek = () => {
    if (currentWeek < 3) {
      setCurrentWeek(currentWeek + 1);
      setSelectedDayIndex(0);
    }
  };

  const handleSave = () => {
    console.log("Data Konsumsi Disimpan:", dailyMeals);
    alert("Riwayat konsumsi makan berhasil disimpan!");
    router.back();
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("mealplan-user");
    router.replace("/login");
  };

  return (
    <div className="min-h-screen w-full pb-16 relative overflow-x-hidden" style={{ background: "#f9f9ff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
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

      {/* Top bar / Header */}
      <div className="relative flex items-center justify-between px-4 sm:px-8 pt-6 pb-2 max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-3">
          {/* Tombol Hamburger Mobile */}
          <button onClick={() => setMobileMenuOpen(true)} className="p-2.5 bg-white rounded-xl shadow-xs border border-gray-200 md:hidden text-gray-700 hover:bg-gray-50 transition-colors shrink-0 cursor-pointer">
            <Menu size={20} />
          </button>

          <button type="button" onClick={() => router.back()} className="hidden sm:flex items-center gap-2 font-['Poppins',sans-serif] font-medium text-base text-black hover:opacity-70 transition-opacity cursor-pointer">
            <span className="flex items-center justify-center bg-white rounded-full w-10 h-8 shadow-sm border border-gray-200">
              <ArrowLeft size={18} />
            </span>
            Keluar
          </button>
        </div>

        {/* Profil Pojok Kanan Atas */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-800 leading-tight">{currentUser?.full_name || currentUser?.username || "Memuat..."}</p>
            <p className="text-xs text-gray-500 leading-tight">{currentUser?.tenant?.tenant_name || "Puskesmas"}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border border-gray-300 shrink-0">
            <User className="w-6 h-6 text-gray-500" />
          </div>
        </div>
      </div>

      <main className="px-4 sm:px-8 max-w-5xl mx-auto w-full min-w-0">
        {/* Tombol Keluar versi Mobile di bawah header */}
        <div className="mt-2 sm:hidden">
          <button type="button" onClick={() => router.back()} className="flex items-center gap-2 font-['Poppins',sans-serif] font-medium text-sm text-black hover:opacity-70 transition-opacity cursor-pointer">
            <span className="flex items-center justify-center bg-white rounded-full w-8 h-8 shadow-sm border border-gray-200">
              <ArrowLeft size={16} />
            </span>
            Keluar
          </button>
        </div>

        {/* Title Section */}
        <div className="mb-6 mt-4">
          <h1 className="text-xl sm:text-2xl font-bold text-[#1e293b] italic leading-tight">
            Riwayat Konsumsi <span className="not-italic font-normal text-gray-600 block sm:inline">- {patient?.patient_name || "Memuat..."}</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">Catat konsumsi makanan pasien dengan cara manual atau unggah file untuk input lebih cepat.</p>
        </div>

        {/* Week & Date Selector Navigator Box */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="text-center text-sm font-bold text-gray-700 mb-3">{weeksData[currentWeek].weekLabel}</div>

          <div className="flex items-center justify-between gap-1 sm:gap-2">
            <button
              onClick={handlePrevWeek}
              disabled={currentWeek === 1}
              className={`p-2 rounded-full border border-gray-300 transition-colors shrink-0 ${currentWeek === 1 ? "opacity-30 cursor-not-allowed bg-gray-100" : "hover:bg-blue-50 text-blue-600 cursor-pointer"}`}
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <div className="flex items-center gap-1.5 sm:gap-3 overflow-x-auto py-1 px-1 no-scrollbar w-full justify-start sm:justify-center">
              {weeksData[currentWeek].days.map((day, idx) => {
                const isSelected = selectedDayIndex === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedDayIndex(idx)}
                    className={`flex flex-col items-center justify-center px-3 py-2 rounded-xl border transition-all cursor-pointer shrink-0 ${
                      isSelected ? "bg-[#fef08a] border-yellow-300 text-gray-900 shadow-sm scale-105 font-bold" : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <span className="text-[10px] sm:text-[11px] text-gray-500">{day.dateStr}</span>
                    <span className="text-base sm:text-lg">{day.dayNum}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleNextWeek}
              disabled={currentWeek === 3}
              className={`p-2 rounded-full border border-gray-300 transition-colors shrink-0 ${currentWeek === 3 ? "opacity-30 cursor-not-allowed bg-gray-100" : "hover:bg-blue-50 text-blue-600 cursor-pointer"}`}
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        {/* Section Header & Checklist All Button */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          <p className="text-sm font-semibold text-gray-700">Jadwal Makan ({weeksData[currentWeek].days[selectedDayIndex].dateStr})</p>

          <button
            type="button"
            onClick={handleToggleChecklistAll}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer shadow-xs w-full sm:w-auto justify-center ${
              isAllChecked ? "bg-blue-50 border-blue-300 text-blue-700 hover:bg-blue-100" : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            {isAllChecked ? (
              <>
                <SquareCheck className="w-4 h-4 text-blue-600" />
                <span>Batalkan Centang Semua</span>
              </>
            ) : (
              <>
                <CheckCheck className="w-4 h-4 text-gray-500" />
                <span>Pilih Semua Sesuai Meal Plan</span>
              </>
            )}
          </button>
        </div>

        {/* Meal Input Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {mealCards.map((meal) => {
            const data = activeMealData[meal.key];
            return (
              <div key={meal.key} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-gray-900">{meal.title}</h3>
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-600 font-medium select-none">
                    <input
                      type="checkbox"
                      checked={data.isAccordingToMealPlan}
                      onChange={(e) => handleFieldChange(meal.key, "isAccordingToMealPlan", e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-300 cursor-pointer"
                    />
                    Sesuai dengan Meal Plan
                  </label>
                </div>

                <div className="mb-4">
                  <textarea
                    rows={3}
                    value={data.foodText}
                    onChange={(e) => handleFieldChange(meal.key, "foodText", e.target.value)}
                    placeholder="Tuliskan makanan yang dikonsumsi..."
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:bg-white resize-none"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleFieldChange(meal.key, "status", data.status === "lupa" ? "normal" : "lupa")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all shadow-sm cursor-pointer ${
                      data.status === "lupa" ? "bg-amber-600 ring-2 ring-amber-300" : "bg-[#f59e0b] hover:bg-amber-600"
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    Pasien Lupa
                  </button>

                  <button
                    type="button"
                    onClick={() => handleFieldChange(meal.key, "status", data.status === "tidak_makan" ? "normal" : "tidak_makan")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all shadow-sm cursor-pointer ${
                      data.status === "tidak_makan" ? "bg-red-700 ring-2 ring-red-300" : "bg-[#dc2626] hover:bg-red-700"
                    }`}
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Tidak Makan
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Simpan Riwayat Makan Button */}
        <div className="flex justify-end">
          <button onClick={handleSave} className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-slate-500 hover:bg-slate-600 transition-colors shadow-sm cursor-pointer w-full sm:w-auto">
            <Save className="w-4 h-4" />
            Simpan Riwayat Makan
          </button>
        </div>
      </main>
    </div>
  );
}
