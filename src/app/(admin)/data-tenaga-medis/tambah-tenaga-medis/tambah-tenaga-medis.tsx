"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { FiArrowLeft, FiEye, FiEyeOff, FiSave } from "react-icons/fi";

interface MedicalWorkerForm {
  name: string;
  email: string;
  phone: string;
  profession: string;
  healthCenter: string;
  password: string;
  confirmPassword: string;
}

const initialForm: MedicalWorkerForm = {
  name: "",
  email: "",
  phone: "",
  profession: "",
  healthCenter: "",
  password: "",
  confirmPassword: "",
};

export default function AddMedicalWorkerPage() {
  const [form, setForm] = useState<MedicalWorkerForm>(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");

  const updateField = (field: keyof MedicalWorkerForm, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    if (!form.name || !form.email || !form.phone || !form.profession || !form.healthCenter || !form.password || !form.confirmPassword) {
      setMessage("Semua kolom wajib diisi.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setMessage("Konfirmasi password belum sama.");
      return;
    }

    console.log("Data tenaga medis:", form);
    setMessage("Data tenaga medis berhasil disimpan.");
  };

  return (
    <div className="max-w-[930px]">
      {/* Header halaman */}
      <div className="mb-8">
        <Link href="/tenaga-medis" className="mb-5 flex w-fit items-center gap-2 text-sm font-semibold text-[#4169b1] transition hover:text-[#284a85]">
          <FiArrowLeft size={17} />
          Kembali
        </Link>
      </div>

      {/* Form card */}
      <div className="overflow-hidden rounded-xl border border-[#bdd3f3] bg-white">
        <div className="border-b border-[#d6e2f4] px-9 py-6">
          <h2 className="text-[22px] font-bold text-[#172033]">Informasi Tenaga Medis</h2>
        </div>

        <form onSubmit={handleSubmit} className="px-9 py-8">
          <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
            <FormField label="Nama Lengkap" required>
              <input type="text" value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Masukkan nama lengkap" className={inputClass} />
            </FormField>

            <FormField label="Email" required>
              <input type="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} placeholder="Masukkan alamat email" className={inputClass} />
            </FormField>

            <FormField label="Nomor Telepon" required>
              <input type="tel" value={form.phone} onChange={(event) => updateField("phone", event.target.value)} placeholder="Contoh: 081234567890" className={inputClass} />
            </FormField>

            <FormField label="Profesi" required>
              <select value={form.profession} onChange={(event) => updateField("profession", event.target.value)} className={inputClass}>
                <option value="">Pilih profesi</option>
                <option value="Dokter">Dokter</option>
                <option value="Ahli Gizi">Ahli Gizi</option>
                <option value="Perawat">Perawat</option>
                <option value="Bidan">Bidan</option>
              </select>
            </FormField>

            <FormField label="Asal Puskesmas" required>
              <input type="text" value={form.healthCenter} onChange={(event) => updateField("healthCenter", event.target.value)} placeholder="Masukkan asal puskesmas" className={inputClass} />
            </FormField>

            <div className="hidden md:block" />

            <FormField label="Password" required>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} value={form.password} onChange={(event) => updateField("password", event.target.value)} placeholder="Masukkan password" className={`${inputClass} pr-12`} />

                <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b]">
                  {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              </div>
            </FormField>

            <FormField label="Konfirmasi Password" required>
              <div className="relative">
                <input type={showConfirmPassword ? "text" : "password"} value={form.confirmPassword} onChange={(event) => updateField("confirmPassword", event.target.value)} placeholder="Ulangi password" className={`${inputClass} pr-12`} />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((value) => !value)}
                  aria-label={showConfirmPassword ? "Sembunyikan konfirmasi password" : "Tampilkan konfirmasi password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b]"
                >
                  {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              </div>
            </FormField>
          </div>

          {message && <div className={`mt-6 rounded-md px-4 py-3 text-sm ${message.includes("berhasil") ? "border border-green-200 bg-green-50 text-green-700" : "border border-red-200 bg-red-50 text-red-700"}`}>{message}</div>}

          <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-[#e2e8f0] pt-6">
            <Link href="/tenaga-medis" className="flex h-11 items-center justify-center rounded-md border border-[#b8c5d8] bg-white px-6 text-sm font-semibold text-[#46566d] transition hover:bg-[#f5f7fa]">
              Batal
            </Link>

            <button type="submit" className="flex h-11 items-center justify-center gap-2 rounded-md bg-[#4169b1] px-6 text-sm font-semibold text-white transition hover:bg-[#345796]">
              <FiSave size={17} />
              Simpan Data
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inputClass = "h-11 w-full rounded-md border border-[#a9c7ef] bg-white px-4 text-sm text-[#263244] outline-none transition placeholder:text-[#a6afbb] focus:border-[#4169b1] focus:ring-2 focus:ring-blue-100";

interface FormFieldProps {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}

function FormField({ label, required = false, children }: FormFieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#293347]">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {children}
    </div>
  );
}
