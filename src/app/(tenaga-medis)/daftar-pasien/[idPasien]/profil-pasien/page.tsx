"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Eye, Plus, User } from "lucide-react";

const riwayatData = [
  { no: 1, mealPlan: "MP 1", tanggalMulai: "31 Mei 2026", tanggalBerakhir: "10 Juni 2026", perulangan: "3x" },
  { no: 1, mealPlan: "MP 1", tanggalMulai: "31 Mei 2026", tanggalBerakhir: "10 Juni 2026", perulangan: "3x" },
  { no: 1, mealPlan: "MP 1", tanggalMulai: "31 Mei 2026", tanggalBerakhir: "10 Juni 2026", perulangan: "3x" },
  { no: 1, mealPlan: "MP 1", tanggalMulai: "31 Mei 2026", tanggalBerakhir: "10 Juni 2026", perulangan: "3x" },
  { no: 1, mealPlan: "MP 1", tanggalMulai: "31 Mei 2026", tanggalBerakhir: "10 Juni 2026", perulangan: "3x" },
];

export default function App() {
  const params = useParams();
  const idPasien = params.idPasien;

  const [patient, setPatient] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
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

      setPatient(result.data);
      setForm({
        birth_date: result.data.birth_date ? result.data.birth_date.slice(0, 10) : "",
        whatsapp_number: result.data.whatsapp_number || "",
        occupation: result.data.occupation || "",
        allergies:
          result.data.allergies?.map((allergy: any) => allergy.allergy_name).join(", ") || "",
        address: result.data.address || "",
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
    setForm({
      birth_date: patient?.birth_date ? patient.birth_date.slice(0, 10) : "",
      whatsapp_number: patient?.whatsapp_number || "",
      occupation: patient?.occupation || "",
      allergies:
        patient?.allergies?.map((allergy: any) => allergy.allergy_name).join(", ") || "",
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

  const inputClass = (editable: boolean) =>
    `w-full rounded-lg border px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300 ${
      editable ? "border-blue-300 bg-white" : "border-gray-200 bg-gray-50"
    }`;

  return (
    <div
      className="min-h-screen w-full"
      style={{ background: "#f9f9ff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Notification popup — pola sama kayak Tambah Pasien Baru */}
      {notification && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/30 px-4">
          <div className="w-full max-w-[430px] rounded-[20px] bg-white px-7 py-6 shadow-2xl">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                  notification.type === "success"
                    ? "bg-green-100 text-green-600"
                    : "bg-[#ffe0e0] text-[#ec4949]"
                }`}
              >
                <span className="text-[22px] font-bold">
                  {notification.type === "success" ? "✓" : "!"}
                </span>
              </div>
              <h2 className="font-poppins text-[21px] font-semibold text-[#001c37]">
                {notification.type === "success" ? "Berhasil" : "Gagal"}
              </h2>
            </div>

            <div className="mt-5 ml-[64px]">
              <p className="font-poppins text-[14px] leading-6 text-[#596579] whitespace-pre-line">
                {notification.message}
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setNotification(null)}
                className="rounded-[9px] bg-[#4169b1] px-5 py-2.5 font-poppins text-[14px] font-semibold text-white transition-colors hover:bg-[#345796]"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Nav */}
      <header className="w-full flex justify-end items-center px-8 py-4 bg-transparent">
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-800 leading-tight">Annisa Wijaya</p>
            <p className="text-xs text-gray-500 leading-tight">Perawat Puskesmas Halimun</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border border-gray-300">
            <User className="w-6 h-6 text-gray-500" />
          </div>
        </div>
      </header>

      <main className="px-8 pb-12 max-w-5xl mx-auto w-full">
        {/* Patient Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-white/60 p-6 mb-8">
          {/* Patient Header */}
          <div className="flex items-start justify-between gap-5 mb-6">
            <div className="flex items-start gap-5">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-blue-500 font-bold text-xl flex-shrink-0"
                style={{ background: "#dbeafe" }}
              >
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
                <h1 className="text-2xl font-bold text-blue-600 leading-tight">
                  {patient?.patient_name || "Memuat..."}
                </h1>
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ background: "#f87171" }}
                  >
                   Undefined
                  </span>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ background: "#374151" }}
                  >
                    {patient?.gender === "MALE" ? "Laki - Laki" : "Perempuan"}
                  </span>
                </div>
                <button
                    className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                    onClick={() => {
                      if (!patient.whatsapp_number) return;
                      const phone = patient.whatsapp_number.replace(/^0/, "62");
                      window.open(`https://wa.me/${phone}`, "_blank");
                    }}
                  >
                    <img
                      src="/images/whatsapp.png"
                      alt="WhatsApp"
                      className="w-[28px] h-[28px] object-contain"
                    />
                    <span className="text-[16px] font-medium text-black">Hubungi Pasien</span>
                  </button>
              </div>
            </div>

            {/* Tombol Edit / Simpan tunggal */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {isEditing && (
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={isSaving}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                >
                  Batal
                </button>
              )}
              <button
                type="button"
                onClick={handleEditClick}
                disabled={isSaving}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
              >
                {isSaving ? "Menyimpan..." : isEditing ? "Simpan" : "Edit"}
              </button>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4">
            {/* Column 1 */}
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1 font-normal">Tanggal lahir</label>
                {isEditing ? (
                  <input
                    type="date"
                    value={form.birth_date}
                    onChange={(e) => setForm({ ...form, birth_date: e.target.value })}
                    className={inputClass(true)}
                  />
                ) : (
                  <div className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700">
                    {patient?.birth_date
                      ? new Date(patient.birth_date).toLocaleDateString("id-ID")
                      : "-"}
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1 font-normal">Usia (tahun)</label>
                <div
                  className="w-full rounded-lg px-3 py-2 text-sm text-gray-700"
                  style={{ background: "#dbeafe", border: "1px solid #bfdbfe" }}
                >
                  {patient?.age ?? "-"}
                </div>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1 font-normal">Alergi / pantangan</label>
                <input
                  type="text"
                  value={form.allergies}
                  readOnly={!isEditing}
                  onChange={(e) => setForm({ ...form, allergies: e.target.value })}
                  placeholder="pisahkan dengan koma"
                  className={inputClass(isEditing)}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1 font-normal">Alamat</label>
                <input
                  type="text"
                  value={form.address}
                  readOnly={!isEditing}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className={inputClass(isEditing)}
                />
              </div>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1 font-normal">Profesi</label>
                <input
                  type="text"
                  value={form.occupation}
                  readOnly={!isEditing}
                  onChange={(e) => setForm({ ...form, occupation: e.target.value })}
                  className={inputClass(isEditing)}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1 font-normal">WhatsApp</label>
                <input
                  type="text"
                  value={form.whatsapp_number}
                  readOnly={!isEditing}
                  onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })}
                  className={inputClass(isEditing)}
                />
              </div>
            </div>
          </div>

          {/* Add Button */}
          <div className="flex justify-end mt-6">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-blue-600 border-2 border-blue-400 hover:bg-blue-50 transition-colors">
              <Plus className="w-4 h-4" />
              Tambah Riwayat Konsumsi
            </button>
          </div>
        </div>

        {/* Riwayat Konsumsi Section */}
        <div>
          <h2 className="text-xl font-bold text-blue-600 mb-4">Riwayat Konsumsi</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-white/60 overflow-hidden">
            <table className="w-full text-sm">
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
                {riwayatData.map((row, i) => (
                  <tr key={i} className="border-t border-gray-100 hover:bg-blue-50/40 transition-colors">
                    <td className="px-6 py-3.5 text-center text-gray-700">{row.no}</td>
                    <td className="px-6 py-3.5 text-center text-gray-700">{row.mealPlan}</td>
                    <td className="px-6 py-3.5 text-center text-gray-700">{row.tanggalMulai}</td>
                    <td className="px-6 py-3.5 text-center text-gray-700">{row.tanggalBerakhir}</td>
                    <td className="px-6 py-3.5 text-center text-gray-700">{row.perulangan}</td>
                    <td className="px-6 py-3.5 text-center">
                      <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-300 text-blue-600 text-xs font-medium hover:bg-blue-50 transition-colors">
                        <Eye className="w-3.5 h-3.5" />
                        Lihat Riwayat
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}