import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Utensils,
  HelpCircle,
  LogOut,
  Search,
  FileX,
} from "lucide-react";

type StatusType = "Aktif" | "Belum Ada" | "Overdue" | "Selesai";

interface Patient {
  id: number;
  name: string;
  age: string;
  lastVisit: string;
  mealPlan: string;
  status: StatusType;
  hasActivePlan: boolean;
}

const patients: Patient[] = [
  { id: 1, name: "Andi Saputra", age: "45 th", lastVisit: "5 mei 2026", mealPlan: "Ke - 4", status: "Aktif", hasActivePlan: true },
  { id: 2, name: "Andi Saputra", age: "45 th", lastVisit: "2 Minggu Lalu", mealPlan: "Ke - 4", status: "Belum Ada", hasActivePlan: false },
  { id: 3, name: "Andi Saputra", age: "45 th", lastVisit: "2 Minggu Lalu", mealPlan: "Ke - 4", status: "Overdue", hasActivePlan: false },
  { id: 4, name: "Andi Saputra", age: "45 th", lastVisit: "2 Minggu Lalu", mealPlan: "Ke - 4", status: "Selesai", hasActivePlan: false },
];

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

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: false },
  { icon: Users, label: "Profil Pasien", active: false },
  { icon: ClipboardList, label: "Riwayat Konsumsi pasien", active: false },
  { icon: Utensils, label: "Rekomendasi Menu Makanan", active: true },
];

export default function App() {
  return (
    <div
      className="flex min-h-screen bg-[#f9f9ff] font-['Poppins',sans-serif]"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Sidebar */}
      <aside className="relative flex flex-col w-[220px] shrink-0 bg-[#a6c4f1] rounded-r-[60px] min-h-screen z-10 shadow-lg">
        {/* Logo area */}
        <div className="flex flex-col items-center pt-10 pb-6 px-4 gap-3">
          <div className="flex items-center gap-3">
            {/* Logo circle */}
            <div className="flex items-center justify-center size-[64px] rounded-full bg-white shadow">
              <div className="flex items-center justify-center size-[52px] rounded-full bg-[#a6c4f1]">
                <svg viewBox="0 0 40 40" className="size-8" fill="none">
                  <circle cx="20" cy="20" r="20" fill="#a6c4f1" />
                  <path d="M20 10 L20 30 M10 20 L30 20" stroke="white" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <span className="text-[#001c37] font-semibold text-base leading-tight">
              Puskesmas<br />Halimun
            </span>
          </div>

          {/* Badge */}
          <div className="mt-1 px-3 py-1 bg-white border border-[#0747a5] rounded-full">
            <span className="text-black text-[11px] font-normal whitespace-nowrap">
              Manajemen Gizi Pasien Diabetes
            </span>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex flex-col gap-1 px-3 mt-4 flex-1">
          {navItems.map(({ icon: Icon, label, active }) => (
            <button
              key={label}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-colors cursor-pointer w-full
                ${active
                  ? "bg-[#f9f9ff] text-[#001c37] font-medium shadow-sm"
                  : "text-[#00201d] hover:bg-white/40"
                }`}
            >
              <Icon
                size={20}
                className={active ? "text-[#376DA1]" : "text-[#001c37]"}
                strokeWidth={active ? 2 : 1.8}
              />
              <span className="text-sm leading-tight">{label}</span>
            </button>
          ))}

          {/* Support */}
          <button className="flex items-center gap-3 px-3 py-3 rounded-xl text-left text-[#475569] hover:bg-white/40 cursor-pointer w-full mt-1">
            <HelpCircle size={20} strokeWidth={1.8} />
            <span className="text-sm">Support</span>
          </button>
        </nav>

        {/* Log Out */}
        <div className="px-6 pb-10 pt-4">
          <button className="flex items-center justify-center gap-3 w-full bg-[#ba2c27] text-white rounded-[30px] py-4 shadow-md hover:bg-[#9e2420] transition-colors cursor-pointer">
            <LogOut size={20} strokeWidth={1.8} />
            <span className="font-bold text-base">Log Out</span>
          </button>
        </div>
      </aside>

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
              placeholder="Cari Pasien"
              className="w-full bg-[#efecec] border border-black rounded-full pl-12 pr-5 py-3 text-lg text-[#918888] italic placeholder:text-[#918888] outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
        </div>

        {/* Table card */}
        <div className="px-10 pb-10">
          <div
            className="rounded-2xl overflow-hidden shadow-sm"
            style={{
              background: "linear-gradient(to bottom, #c9d0f5 0%, #c9d0f5 60px, white 60px)",
            }}
          >
            {/* Table header */}
            <div className="grid items-center px-6 py-4 border-b-2 border-[#d9d9d9]"
              style={{ gridTemplateColumns: "50px 60px 1fr 80px 160px 100px 120px 140px" }}
            >
              {["ID", "", "Nama Pasien", "Usia", "Kunjungan Terakhir", "Meal Plan", "Status", "Aksi"].map(
                (col, i) => (
                  <span
                    key={i}
                    className="text-[#001c37] font-medium text-base"
                  >
                    {col}
                  </span>
                )
              )}
            </div>

            {/* Rows */}
            {patients.map((p) => (
              <div
                key={p.id}
                className="grid items-center px-6 py-4 border-b border-[#d9d9d9] last:border-b-0 hover:bg-blue-50/40 transition-colors"
                style={{ gridTemplateColumns: "50px 60px 1fr 80px 160px 100px 120px 140px" }}
              >
                <span className="text-black text-base">{p.id}</span>
                <Avatar initials="AS" />
                <span className="text-black text-base">{p.name}</span>
                <span className="text-black text-base">{p.age}</span>
                <span className="text-black text-base">{p.lastVisit}</span>
                <span className="text-black text-base">{p.mealPlan}</span>
                <div>
                  <StatusBadge status={p.status} />
                </div>
                <div>
                  <button
                    className={`px-4 py-2 rounded-xl text-white text-sm font-medium shadow transition-opacity hover:opacity-80 cursor-pointer
                      ${p.hasActivePlan ? "bg-[#b6b8bb]" : "bg-[#001a42]"}`}
                  >
                    Buat Meal Plan
                  </button>
                </div>
              </div>
            ))}

            {/* Load more */}
            <div className="flex flex-col items-center justify-center py-8 opacity-40 gap-2 cursor-pointer hover:opacity-60 transition-opacity">
              <FileX size={32} className="text-[#cbd5e1]" strokeWidth={1.5} />
              <span className="text-sm text-black font-medium">Tampilkan baris lainnya...</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
