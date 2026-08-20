"use client";
import { useState, useRef, useEffect } from "react";
import { Save, RefreshCw, ChevronDown } from "lucide-react";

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

function GenderDropdown({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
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
  const label = value || "Pilih";

  return (
    <div ref={ref} className="relative w-full max-w-[485px]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full h-[59px] flex items-center justify-between px-[22px] rounded-[10px] border-2 border-[#fff6b9] bg-[#ffffe5] text-[#516f9c] font-poppins font-medium text-[18px]"
      >
        <span>{label}</span>
        <ChevronDown
          size={22}
          className={`text-[#516f9c] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute z-20 top-[calc(100%+4px)] left-0 w-full rounded-[10px] overflow-hidden shadow-md border-2 border-[#d9d9d9] bg-white">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
              className="w-full h-[59px] flex items-center px-[22px] text-[#516f9c] font-poppins font-medium text-[18px] hover:bg-[#f0f6ff] transition-colors border-b border-[#f0f0f0] last:border-b-0"
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function InputField({
  placeholder,
  value,
  onChange,
  type = "text",
}: {
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full max-w-[485px] h-[59px] px-[22px] rounded-[10px] border-2 border-[#d9d9d9] bg-white text-[#001c37] font-poppins font-medium text-[18px] placeholder:text-[#9b9b9b] placeholder:font-medium focus:outline-none focus:border-[#7aabf0] transition-colors"
    />
  );
}

function TextareaField({
  placeholder,
  value,
  onChange,
  rows = 3,
}: {
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full max-w-[485px] px-[22px] py-[14px] rounded-[10px] border-2 border-[#d9d9d9] bg-white text-[#001c37] font-poppins font-medium text-[18px] placeholder:text-[#9b9b9b] placeholder:font-medium focus:outline-none focus:border-[#7aabf0] transition-colors resize-none"
    />
  );
}

function FieldLabel({
  children,
  required,
}: {
  children: string;
  required?: boolean;
}) {
  return (
    <label className="font-poppins font-medium text-[18px] text-black leading-tight">
      {children}{" "}
      {required && <span className="text-[#ec4949]">*</span>}
    </label>
  );
}

export default function TambahPasienBaru() {
  const [user, setUser] = useState<any>(null);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);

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

  const emptyFields = requiredFields
    .filter((field) => !field.value.trim())
    .map((field) => field.label);

  if (emptyFields.length > 0) {
    setNotification({
      type: "error",
      message: `Mohon lengkapi data berikut:\n${emptyFields
        .map((field) => `• ${field}`)
        .join("\n")}`,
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

    // Mapping gender frontend → enum backend
    const genderMap: Record<string, string> = {
      "Perempuan": "FEMALE",
      "Laki - Laki": "MALE",
    };

    // Ambil daftar pasien untuk menentukan nomor rekam medis berikutnya
    const patientsResponse = await fetch(
      "http://localhost:7000/api/patients",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const patientsResult = await patientsResponse.json();

    if (!patientsResponse.ok) {
      setNotification({
        type: "error",
        message:
          patientsResult.message ||
          "Gagal mengambil data pasien sebelumnya.",
      });
      return;
    }

    const patients = patientsResult.data || [];

    // Cari nomor rekam medis terbesar
    const medicalRecordNumbers = patients
      .map((patient: any) => {
        const value = patient.medical_record_number;

        if (!value) return 0;

        const match = String(value).match(/\d+$/);

        return match ? Number(match[0]) : 0;
      })
      .filter((number: number) => number > 0);

    const nextNumber =
      medicalRecordNumbers.length > 0
        ? Math.max(...medicalRecordNumbers) + 1
        : 1;

    const medicalRecordNumber = `RM-${String(
      nextNumber
    ).padStart(3, "0")}`;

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

    console.log("Payload pasien:", payload);

    const response = await fetch(
      "http://localhost:7000/api/patients",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      }
    );

    const result = await response.json();
    console.log("STATUS:", response.status);
    console.log("RESPONSE:", result);

    if (!response.ok) {
       console.error("Create patient status:", response.status);
       console.error("Create patient response:", result);

      setNotification({
        type: "error",
        message:
          result.message ||
          "Gagal menambahkan pasien.",
      });

      return;
    }

    console.log("Patient created:", result);

    setNotification({
      type: "success",
      message: `Pasien berhasil ditambahkan!\nNo. Rekam Medis: ${medicalRecordNumber}`,
    });

    // Kosongkan form setelah berhasil
    setForm(EMPTY_FORM);
  } catch (error) {
    console.error("Create patient error:", error);

    setNotification({
      type: "error",
      message: "Tidak dapat terhubung ke server.",
    });
  }
}

  const age = calculateAge(form.tanggalLahir);

  return (
    <div
      className="min-h-screen w-full relative overflow-hidden"
      style={{ backgroundColor: "#f9f9ff", fontFamily: "'Poppins', sans-serif" }}
    >
    {notification && (
      <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/30 px-4">
        <div className="w-full max-w-[430px] rounded-[20px] bg-white px-7 py-6 shadow-2xl">

          {/* Header popup */}
          <div className="flex items-center gap-4">
            {/* Icon warning */}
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

            {/* Judul */}
            <h2 className="font-poppins text-[21px] font-semibold text-[#001c37]">
              {notification.type === "success"
                ? "Berhasil"
                : "Data Belum Lengkap"}
            </h2>
          </div>

          {/* Isi */}
          <div className="mt-5 ml-[64px]">
            <p className="font-poppins text-[14px] leading-6 text-[#596579]">
              {notification.type === "success"
                ? notification.message
                : "Mohon lengkapi data berikut:"}
            </p>

            {notification.type === "error" && (
              <div className="mt-2 space-y-1 font-poppins text-[14px] leading-6 text-[#596579]">
                {notification.message
                  .replace("Mohon lengkapi data berikut:\n", "")
                  .split("\n")
                  .map((field) => (
                    <p key={field}>
                      {field}
                    </p>
                  ))}
              </div>
            )}
          </div>

          {/* Button */}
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
      {/* Nurse illustration — bottom left */}
      <div className="absolute bottom-[-20px] left-[40px] w-[180px] pointer-events-none select-none z-[5]">
        <img
          src="/images/nurse-icon.png"
          alt="Nurse illustration"
          className="w-full object-contain object-bottom"
        />
      </div>

      {/* User profile — top right */}
      <div className="absolute top-8 right-8 flex items-center gap-3">
        <div className="text-right">
          <p className="font-poppins font-medium text-[15px] text-black leading-tight">
            {user?.full_name}
          </p>
          <p className="font-poppins font-normal text-[11px] text-gray-500 leading-tight">
            Perawat Puskesmas Halimun
          </p> 
        </div>
        <div className="w-[52px] h-[52px] rounded-full overflow-hidden border-2 border-gray-200 bg-gray-100 flex-shrink-0">
          <img
            src="/images/logo-profil.png"
            alt="Annisa Wijaya"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Page header */}
      <div className="pt-[60px] px-6 md:px-10 lg:px-14 max-w-[1100px] ml-5">
        <h1 className="font-poppins font-semibold text-[36px] md:text-[44px] text-[#001c37] leading-tight mb-2">
          Tambah Pasien Baru
        </h1>
        <p className="font-poppins font-normal text-[15px] text-black">
          Masukkan{" "}
          <strong className="font-bold">informasi pasien baru </strong>
          dengan lengkap dan benar.{" "}
          <strong className="font-bold">Kolom bertanda (*)</strong> wajib diisi.
        </p>
      </div>

      {/* Card */}
      <div className="mx-4 md:mx-6 lg:mx-10 xl:mx-14 mt-6 mb-10 max-w-[1100px] xl:mx-auto">
        <form
          onSubmit={handleSave}
          className="bg-white rounded-[32px] px-6 md:px-10 lg:px-14 py-10 shadow-sm"
        >
          {/* Two-column form grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-7">
            {/* LEFT COLUMN */}
            <div className="flex flex-col gap-7">
              {/* Nama lengkap */}
              <div className="flex flex-col gap-3">
                <FieldLabel required>Nama lengkap</FieldLabel>
                <InputField
                  placeholder="Contoh: Andi Saputra"
                  value={form.namaLengkap}
                  onChange={set("namaLengkap")}
                />
              </div>

              {/* Tanggal lahir */}
              <div className="flex flex-col gap-3">
                <FieldLabel required>Tanggal lahir</FieldLabel>
                <input
                  type="date"
                  value={form.tanggalLahir}
                  onChange={(e) => set("tanggalLahir")(e.target.value)}
                  className="w-full max-w-[485px] h-[59px] px-[22px] rounded-[10px] border-2 border-[#d9d9d9] bg-white text-[#516f9c] font-poppins font-medium text-[18px] focus:outline-none focus:border-[#7aabf0] transition-colors"
                  style={{ colorScheme: "light" }}
                />
              </div>

              {/* Usia (auto-calculated) */}
              <div className="w-full max-w-[485px] rounded-[10px] border-2 border-[#cee2ff] bg-[#e3eeff] px-4 py-3">
                <p className="font-poppins font-medium text-[16px] text-black mb-2">
                  Usia (tahun)
                </p>
                <div className="h-[46px] flex items-center px-[14px] rounded-[8px] border-2 border-[#bed8ff] bg-[#dae9ff]">
                  <span className="font-poppins font-medium text-[18px] text-[#516f9c]">
                    {age}
                  </span>
                </div>
              </div>

              {/* Jenis kelamin */}
              <div className="flex flex-col gap-3">
                <FieldLabel required>Jenis kelamin</FieldLabel>
                <GenderDropdown
                  value={form.jenisKelamin}
                  onChange={set("jenisKelamin")}
                />
              </div>

              {/* WhatsApp */}
              <div className="flex flex-col gap-3">
                <FieldLabel required>WhatsApp</FieldLabel>
                <InputField
                  placeholder="08xxxxxxxxxx"
                  value={form.whatsapp}
                  onChange={set("whatsapp")}
                  type="tel"
                />
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-7">
              {/* Profesi */}
              <div className="flex flex-col gap-3">
                <FieldLabel required>Profesi</FieldLabel>
                <InputField
                  placeholder="Contoh: Guru"
                  value={form.profesi}
                  onChange={set("profesi")}
                />
              </div>

              {/* Alergi / pantangan */}
              <div className="flex flex-col gap-3">
                <FieldLabel required>Alergi / pantangan</FieldLabel>
                <TextareaField
                  placeholder="Contoh: alergi udang, pantang gorengan"
                  value={form.alergi}
                  onChange={set("alergi")}
                  rows={4}
                />
              </div>

              {/* Alamat */}
              <div className="flex flex-col gap-3">
                <FieldLabel required>Alamat</FieldLabel>
                <TextareaField
                  placeholder="Contoh: Jl. Melati No. 12, Tangerang"
                  value={form.alamat}
                  onChange={set("alamat")}
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex justify-end gap-5 mt-10">
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-2 h-[43px] px-5 rounded-[10px] border-2 border-[#c7c7c7] bg-[#f3f3f3] text-[#9a9a9a] font-poppins font-medium text-[16px] hover:bg-[#e8e8e8] transition-colors cursor-pointer"
            >
              <RefreshCw size={18} />
              Kosongkan Form
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 h-[43px] px-5 rounded-[10px] border-2 border-[#c6dcff] bg-[#e7f1ff] text-[#4f7aba] font-poppins font-medium text-[16px] hover:bg-[#d6e8ff] transition-colors cursor-pointer"
            >
              <Save size={18} />
              Simpan Data
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
