"use client";
import { useEffect, useState } from "react";
import {useRouter} from "next/navigation";
import {
  Search,
  FileX,
} from "lucide-react";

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
  return (
    <span
      className={`inline-flex items-center justify-center px-3 py-1 rounded-full border-2 text-sm font-['Poppins',sans-serif] font-normal whitespace-nowrap ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function Avatar({ initials }: { initials: string }) {
  return (
    <div className="flex items-center justify-center size-[38px] rounded-full bg-[#dbeafe] shrink-0">
      <span className="text-[#1d4ed8] text-xs font-bold font-['Poppins',sans-serif]">{initials}</span>
    </div>
  );
}

// Kolom grid-template-columns untuk tabel pasien
const GRID_COLS =
  "55px minmax(220px, 1.5fr) 80px 1.2fr 1fr 1fr 160px";

// Delay debounce sebelum search jalan otomatis (ms)
const SEARCH_DEBOUNCE_MS = 400;

export default function App() {
  const router = useRouter();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  useEffect(() => {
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

  // Debounce: baru update appliedSearch abis user berhenti ngetik SEARCH_DEBOUNCE_MS
  useEffect(() => {
    const timer = setTimeout(() => {
      setAppliedSearch(searchInput.trim());
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const filteredPatients = appliedSearch
    ? patients.filter((p) => p.name.toLowerCase().includes(appliedSearch.toLowerCase()))
    : patients;

  return (
    <div
      className="flex min-h-screen bg-[#f9f9ff] font-['Poppins',sans-serif]"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Main content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-auto">
        {/* Top bar */}
        <div className="flex items-start justify-between px-10 pt-8 pb-4">
          {/* Page title */}
          <div>
            <h1 className="text-[#001c37] text-4xl font-semibold italic">
              Rekomendasi Menu Makanan
            </h1>
            <p className="text-black text-base mt-2">
              Input kondisi pasien dan generate rencana makan 7 hari ke depan
            </p>
          </div>

          {/* User info */}
          <div className="flex items-center gap-3 shrink-0 ml-8">
            <div className="text-right">
              <p className="text-sm font-medium text-black leading-tight">Annisa Wijaya</p>
              <p className="text-xs text-gray-500 leading-tight">Perawat Puskesmas Halimun</p>
            </div>
            <div className="size-[52px] rounded-full overflow-hidden bg-gray-200 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 52 52" fill="none" className="size-full">
                <circle cx="26" cy="26" r="26" fill="#d1d5db" />
                <circle cx="26" cy="21" r="9" fill="#9ca3af" />
                <ellipse cx="26" cy="44" rx="15" ry="10" fill="#9ca3af" />
              </svg>
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div className="px-10 mb-6">
          <div className="relative w-[360px]">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
              <Search size={20} />
            </div>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Cari Pasien"
              className="w-full bg-[#efecec] border border-black rounded-full pl-12 pr-5 py-3 text-lg text-[#918888] italic placeholder:text-[#918888] outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
        </div>

        {/* Table card */}
        <div className="px-10 pb-10">
          <div
            className="rounded-2xl overflow-hidden shadow-sm overflow-x-auto"
            style={{
              background: "linear-gradient(to bottom, #c9d0f5 0%, #c9d0f5 60px, white 60px)",
            }}
          >
            <div style={{ minWidth: "900px" }}>
              {/* Table header */}
              <div
                className="grid items-center px-6 py-4 border-b-2 border-[#d9d9d9]"
                style={{ gridTemplateColumns: GRID_COLS }}
              >
                {["ID", "Nama Pasien", "Usia", "Kunjungan Terakhir", "Meal Plan", "Status", "Aksi"].map(
                  (col, i) => (
                    <span key={i} className="text-[#001c37] font-medium text-base">
                      {col}
                    </span>
                  )
                )}
              </div>

              {/* Loading state */}
              {isLoading && (
                <div className="px-6 py-10 text-center text-gray-500 text-sm">Memuat data pasien...</div>
              )}

              {/* Empty state */}
              {!isLoading && filteredPatients.length === 0 && (
                <div className="flex flex-col items-center justify-center py-10 gap-2">
                  <FileX size={32} className="text-[#cbd5e1]" strokeWidth={1.5} />
                  <span className="text-sm text-gray-500">
                    {appliedSearch ? "Pasien tidak ditemukan" : "Belum ada data pasien"}
                  </span>
                </div>
              )}

              {/* Rows */}
              {!isLoading &&
                filteredPatients.map((p) => (
                  <div
                    key={p.id}
                    className="grid items-center px-6 py-4 border-b border-[#d9d9d9] last:border-b-0 hover:bg-blue-50/40 transition-colors"
                    style={{ gridTemplateColumns: GRID_COLS }}
                  >
                    <span className="text-black text-base">{p.id}</span>
                   <div className="flex items-center gap-3">
                      <Avatar initials={initialsFromName(p.name)} />

                      <span className="text-black text-base">
                        {p.name}
                      </span>
                    </div>
              
                    <span className="text-black text-base">{p.age}</span>
                    <span className="text-black text-base">{p.lastVisit}</span>
                    <span className="text-black text-base">{p.mealPlan}</span>
                    <div>
                      <StatusBadge status={p.status} />
                    </div>
                    <div>
                      <button
                        onClick={() =>
                          router.push(
                            `/rekomendasi-menu/${p.id}/asesmen-kesehatan/identitas-pasien`
                          )
                        }
                        className={`px-4 py-2 rounded-xl text-white text-sm font-medium shadow transition-opacity hover:opacity-80 cursor-pointer
                          ${p.hasActivePlan ? "bg-[#b6b8bb]" : "bg-[#001a42]"}`}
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