"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Utensils,
  HelpCircle,
  LogOut,
  Search,
  FolderOpen,
  Plus,
} from "lucide-react";


type StatusType = "Normal" | "pre-Diabetes" | "tdk-terkontrol" | "terkontrol";

const STATUS_CONFIG: Record<
  StatusType,
  { label: string; bg: string; border: string }
> = {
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
};

function StatusBadge({ status }: { status: StatusType }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className="inline-flex items-center justify-center px-3 py-1 rounded-full text-white text-[10px] font-semibold whitespace-nowrap border"
      style={{ backgroundColor: cfg.bg, borderColor: cfg.border }}
    >
      {cfg.label}
    </span>
  );
}

interface Patient {
  id: number;
  name: string;
  age: number;
  status: StatusType;
  nextCheckup: string;
}

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", key: "dashboard" },
  { icon: Users, label: "Profil Pasien", key: "profil" },
  { icon: ClipboardList, label: "Riwayat Konsumsi pasien", key: "riwayat" },
  { icon: Utensils, label: "Rekomendasi Menu Makanan", key: "rekomendasi" },
  { icon: HelpCircle, label: "Support", key: "support" },
];

export default function App() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  useEffect(() => {
  const storedUser = localStorage.getItem("mealplan-user")

  if (storedUser) {
    setUser(JSON.parse(storedUser));
  }

  const fetchPatients = async () => {
    try {
      setIsLoading(true);

      const token = localStorage.getItem("accessToken");

      if (!token) {
        setErrorMessage("Sesi login tidak ditemukan.");
        return;
      }

      const response = await fetch(
        "http://localhost:7000/api/patients",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        setErrorMessage(
          result.message || "Gagal mengambil data pasien."
        );
        return;
      }

      const mappedPatients: Patient[] = result.data.map(
        (patient: any) => ({
          id: patient.patient_id,
          name: patient.patient_name,
          age: patient.age ?? 0,

          // Sementara, karena kategori belum tersedia
          // dari GET /api/patients
          status: "Normal",

          // Sementara, karena next checkup belum tersedia
          // dari GET /api/patients
          nextCheckup: "Belum ada",
        })
      );

      setPatients(mappedPatients);
    } catch (error) {
      console.error("Fetch patients error:", error);
      setErrorMessage(
        "Tidak dapat terhubung ke server."
      );
    } finally {
      setIsLoading(false);
    }
  };

  fetchPatients();
}, []);

  const filtered = patients.filter((patient) => {
  const keyword = search.toLowerCase();

    return (
        patient.name.toLowerCase().includes(keyword) ||
        patient.id.toString().includes(keyword)
    );
    });

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: "#f9f9ff", fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Main Content */}
      <main className="flex-1 flex flex-col px-8 py-3 min-w-0">
        {/* Top bar: user profile (top right) */}
        <div className="flex justify-end items-center mb-4">
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p
                className="font-semibold text-[#001c37] text-sm leading-tight"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {user?.full_name}
              </p>
              <p
                className="text-[10px] text-gray-500"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Perawat Puskesmas Halimun
              </p>
            </div>
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow">
              <img
                src="images/logo-profil.png"
                alt="logo-profil"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Page heading */}
        <div className="mb-6">
          <h1
            className="italic font-semibold text-[#001c37] text-4xl leading-tight"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Profil Pasien
          </h1>
          <p
            className="text-black text-sm mt-1"
            style={{ fontFamily: "'Poppins', sans-serif", fontStyle: "italic" }}
          >
            Kelola informasi dan data pasien
          </p>
        </div>

        {/* Search + Add button */}
        <div className="flex items-center gap-4 mb-8">
          <div className="relative flex-1 max-w-xs">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama pasien..."
              className="w-full pl-9 pr-4 py-3 rounded-xl border-2 border-[#c1daff] bg-white text-sm outline-none focus:border-[#2a5695] transition-colors"
              style={{ fontFamily: "'Poppins', sans-serif", color: "#9b9b9b" }}
            />
          </div>
          <button
            type="button"
            onClick={() => router.push("/daftar-pasien/tambah-pasien")}
            className="flex items-center gap-2 bg-[#292525] hover:bg-[#3d3838] transition-colors text-white font-semibold rounded-xl px-5 py-3 text-sm whitespace-nowrap"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <Plus size={16} />
            Tambah Pasien
          </button>
        </div>

        {/* Patient Table */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: "linear-gradient(to bottom, #c1daff 0%, #c1daff 87px, #ffffff 88px)",
          }}
        >
          {/* Table header */}
          <div
            className="grid px-8 py-5"
            style={{
              gridTemplateColumns: "60px 1fr 80px 200px 1fr 140px",
            }}
          >
            {["No", "Nama", "Usia", "Kategori", "Checkup Mendatang", "Aksi"].map(
              (col) => (
                <span
                  key={col}
                  className="font-semibold text-[#516f9c] text-sm"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {col}
                </span>
              )
            )}
          </div>

          {/* Divider */}
          <div className="h-px bg-[#93b7ed] mx-0" />

          {/* Table rows */}
          <div className="bg-white rounded-b-2xl divide-y divide-[#e8f0fb]">
            {filtered.length === 0 ? (
              <p className="text-center text-gray-400 py-10 text-sm">
                Tidak ada pasien ditemukan.
              </p>
            ) : (
              filtered.map((patient) => (
                <div
                  key={patient.id}
                  className="grid items-center px-8 py-4"
                  style={{
                    gridTemplateColumns: "60px 1fr 80px 200px 1fr 140px",
                  }}
                >
                  <span
                    className="text-black text-sm font-medium"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {patient.id}
                  </span>
                  <span
                    className="text-black text-sm font-medium"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {patient.name}
                  </span>
                  <span
                    className="text-black text-sm font-medium"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {patient.age}
                  </span>
                  <div>
                    "Undefined"
                  </div>
                  <span
                    className="text-black text-sm font-medium"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {patient.nextCheckup}
                  </span>
                  <div>
                    <button
                    type="button"
                    onClick={() => {
                      console.log("PATIENT ID:", patient.id);
                      console.log(
                        "TARGET:",
                        `/daftar-pasien/${patient.id}/profil-pasien`
                      );

                      router.push(
                        `/daftar-pasien/${patient.id}/profil-pasien`
                      );
                    }}
                    className="flex items-center gap-2 bg-white border-2 border-[#a9c4eb] hover:bg-[#f0f6ff] transition-colors rounded-xl px-3 py-2 text-[#2a5695] text-sm font-medium"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    <FolderOpen size={16} />
                    Lihat Pasien
                  </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
