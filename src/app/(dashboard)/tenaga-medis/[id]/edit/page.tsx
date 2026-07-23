"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { FiArrowLeft, FiEye, FiEyeOff, FiRefreshCw, FiSave } from "react-icons/fi";

interface MedicalWorkerForm {
  name: string;
  role: string;
  email: string;
  healthCenter: string;
  password: string;
  whatsapp: string;
}

const initialForm: MedicalWorkerForm = {
  name: "Andi Saputra",
  role: "Ahli Gizi",
  email: "andi.saputra@xyz.com",
  healthCenter: "Halimun",
  password: "",
  whatsapp: "081234567890",
};

export default function EditMedicalWorkerPage() {
  const [form, setForm] = useState<MedicalWorkerForm>(initialForm);

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const updateField = (field: keyof MedicalWorkerForm, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleReset = () => {
    setForm(initialForm);
    setMessage("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const requiredFields = [form.name, form.role, form.email, form.healthCenter, form.whatsapp];

    if (requiredFields.some((field) => !field.trim())) {
      setMessage("Kolom wajib belum diisi dengan lengkap.");
      return;
    }

    console.log("Data tenaga medis diperbarui:", form);
    setMessage("Data tenaga medis berhasil diperbarui.");
  };

  return (
    <div className="max-w-[1050px]">
      <div className="mb-7">
        <Link href="/tenaga-medis" className="mb-5 flex w-fit items-center gap-2 text-sm font-semibold text-[#4169b1] transition hover:text-[#284a85]">
          <FiArrowLeft size={17} />
          Kembali
        </Link>
      </div>

      <div className="overflow-hidden rounded-[28px] bg-white px-10 py-9 shadow-sm">
        <form onSubmit={handleSubmit}>
          <div className="grid gap-x-16 gap-y-6 md:grid-cols-2">
            {/* Kolom kiri */}
            <div className="space-y-5">
              <FormField label="Nama lengkap" required>
                <input type="text" value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Contoh: Andi Saputra" className={inputClass} />
              </FormField>

              <FormField label="Email" required>
                <input type="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} placeholder="Masukkan email" className={inputClass} />
              </FormField>

              <FormField label="Password baru">
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={(event) => updateField("password", event.target.value)}
                    placeholder="Kosongkan jika tidak ingin mengubah"
                    className={`${inputClass} pr-12`}
                  />

                  <button type="button" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b]">
                    {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                  </button>
                </div>

                <p className="mt-2 text-xs text-[#7a8493]">Biarkan kosong apabila password tidak diubah.</p>
              </FormField>

              <FormField label="WhatsApp" required>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={form.whatsapp}
                  onChange={(event) => {
                    const value = event.target.value.replace(/[^0-9]/g, "");

                    updateField("whatsapp", value);
                  }}
                  placeholder="08xxxxxxxxxx"
                  className={inputClass}
                />
              </FormField>
            </div>

            {/* Kolom kanan */}
            <div className="space-y-5">
              <FormField label="Profesi" required>
                <input type="text" value={form.role} onChange={(event) => updateField("role", event.target.value)} placeholder="Contoh: Ahli Gizi" className={inputClass} />
              </FormField>

              <FormField label="Asal Puskesmas" required>
                <input type="text" value={form.healthCenter} onChange={(event) => updateField("healthCenter", event.target.value)} placeholder="Masukkan asal puskesmas" className={inputClass} />
              </FormField>
            </div>
          </div>

          {message && <div className={`mt-7 rounded-md px-4 py-3 text-sm ${message.includes("berhasil") ? "border border-green-200 bg-green-50 text-green-700" : "border border-red-200 bg-red-50 text-red-700"}`}>{message}</div>}

          <div className="mt-10 flex flex-wrap justify-end gap-4">
            <button type="submit" className="flex h-11 items-center justify-center gap-2 rounded-md border border-[#8ab8ff] bg-[#e6efff] px-6 text-sm font-semibold text-[#31598d] transition hover:bg-[#d5e4ff]">
              <FiSave size={17} />
              Simpan Perubahan
            </button>

            <button type="button" onClick={handleReset} className="flex h-11 items-center justify-center gap-2 rounded-md border border-[#bfc3c9] bg-[#f4f4f4] px-6 text-sm font-semibold text-[#8b8b8b] transition hover:bg-[#e9e9e9]">
              <FiRefreshCw size={17} />
              Reset Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inputClass = "h-11 w-full rounded-md border border-[#c5cbd3] bg-white px-4 text-sm text-[#263244] outline-none transition placeholder:text-[#a8adb5] focus:border-[#4169b1] focus:ring-2 focus:ring-blue-100";

interface FormFieldProps {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}

function FormField({ label, required = false, children }: FormFieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#252525]">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>

      {children}
    </div>
  );
}
