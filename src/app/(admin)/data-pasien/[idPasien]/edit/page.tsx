"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { FiArrowLeft, FiSave } from "react-icons/fi";

interface PatientForm {
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  gender: string;
  address: string;
  diabetesType: string;
  weight: string;
  height: string;
  bloodSugar: string;
  medicalWorker: string;
}

const initialForm: PatientForm = {
  name: "Budi Santoso",
  email: "budi.santoso@gmail.com",
  phone: "081234567890",
  birthDate: "1981-01-15",
  gender: "Laki-laki",
  address: "Jl. Melati No. 12, Jakarta Selatan",
  diabetesType: "Tipe 2",
  weight: "72",
  height: "168",
  bloodSugar: "145",
  medicalWorker: "Andi Saputra",
};

export default function EditPatientPage() {
  const [form, setForm] = useState<PatientForm>(initialForm);
  const [message, setMessage] = useState("");

  const updateField = (field: keyof PatientForm, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const requiredFields = [form.name, form.email, form.phone, form.birthDate, form.gender, form.address, form.diabetesType, form.weight, form.height, form.bloodSugar, form.medicalWorker];

    if (requiredFields.some((field) => !field.trim())) {
      setMessage("Semua kolom wajib diisi.");
      return;
    }

    console.log("Data pasien diperbarui:", form);
    setMessage("Data pasien berhasil diperbarui.");
  };

  return (
    <div className="max-w-[980px]">
      <div className="mb-8">
        <Link href="/pasien/1" className="mb-5 flex w-fit items-center gap-2 text-sm font-semibold text-[#4169b1] transition hover:text-[#284a85]">
          <FiArrowLeft size={17} />
          Kembali
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#bdd3f3] bg-white">
        <div className="border-b border-[#d6e2f4] px-9 py-6">
          <h2 className="text-[22px] font-bold text-[#172033]">Informasi Pasien</h2>
        </div>

        <form onSubmit={handleSubmit} className="px-9 py-8">
          <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
            <FormField label="Nama Lengkap" required>
              <input type="text" value={form.name} onChange={(event) => updateField("name", event.target.value)} className={inputClass} />
            </FormField>

            <FormField label="Email" required>
              <input type="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} className={inputClass} />
            </FormField>

            <FormField label="Nomor Telepon" required>
              <input type="tel" value={form.phone} onChange={(event) => updateField("phone", event.target.value)} className={inputClass} />
            </FormField>

            <FormField label="Tanggal Lahir" required>
              <input type="date" value={form.birthDate} onChange={(event) => updateField("birthDate", event.target.value)} className={inputClass} />
            </FormField>

            <FormField label="Jenis Kelamin" required>
              <select value={form.gender} onChange={(event) => updateField("gender", event.target.value)} className={inputClass}>
                <option value="">Pilih jenis kelamin</option>
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </FormField>

            <FormField label="Tipe Diabetes" required>
              <select value={form.diabetesType} onChange={(event) => updateField("diabetesType", event.target.value)} className={inputClass}>
                <option value="">Pilih tipe diabetes</option>
                <option value="Tipe 1">Diabetes Tipe 1</option>
                <option value="Tipe 2">Diabetes Tipe 2</option>
                <option value="Gestasional">Diabetes Gestasional</option>
              </select>
            </FormField>

            <FormField label="Berat Badan (kg)" required>
              <input type="number" min="1" step="0.1" value={form.weight} onChange={(event) => updateField("weight", event.target.value)} className={inputClass} />
            </FormField>

            <FormField label="Tinggi Badan (cm)" required>
              <input type="number" min="1" step="0.1" value={form.height} onChange={(event) => updateField("height", event.target.value)} className={inputClass} />
            </FormField>

            <FormField label="Gula Darah (mg/dL)" required>
              <input type="number" min="1" value={form.bloodSugar} onChange={(event) => updateField("bloodSugar", event.target.value)} className={inputClass} />
            </FormField>

            <FormField label="Tenaga Medis Pendamping" required>
              <select value={form.medicalWorker} onChange={(event) => updateField("medicalWorker", event.target.value)} className={inputClass}>
                <option value="">Pilih tenaga medis</option>
                <option value="Andi Saputra">Andi Saputra</option>
                <option value="Dina Amelia">Dina Amelia</option>
                <option value="Budi Santoso">Budi Santoso</option>
              </select>
            </FormField>

            <div className="md:col-span-2">
              <FormField label="Alamat" required>
                <textarea value={form.address} onChange={(event) => updateField("address", event.target.value)} rows={4} className={`${inputClass} h-auto resize-none py-3`} />
              </FormField>
            </div>
          </div>

          {message && <div className={`mt-6 rounded-md px-4 py-3 text-sm ${message.includes("berhasil") ? "border border-green-200 bg-green-50 text-green-700" : "border border-red-200 bg-red-50 text-red-700"}`}>{message}</div>}

          <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-[#e2e8f0] pt-6">
            <Link href="/pasien/1" className="flex h-11 items-center justify-center rounded-md border border-[#b8c5d8] bg-white px-6 text-sm font-semibold text-[#46566d] transition hover:bg-[#f5f7fa]">
              Batal
            </Link>

            <button type="submit" className="flex h-11 items-center justify-center gap-2 rounded-md bg-[#4169b1] px-6 text-sm font-semibold text-white transition hover:bg-[#345796]">
              <FiSave size={17} />
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inputClass = "h-11 w-full rounded-md border border-[#a9c7ef] bg-white px-4 text-sm text-[#263244] outline-none transition focus:border-[#4169b1] focus:ring-2 focus:ring-blue-100";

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
