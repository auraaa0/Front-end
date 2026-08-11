"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";
import { FiArrowLeft, FiRefreshCw, FiSave } from "react-icons/fi";

interface PatientForm {
  name: string;
  birthDate: string;
  age: string;
  gender: string;
  whatsapp: string;
  profession: string;
  allergies: string;
  address: string;
}

const initialForm: PatientForm = {
  name: "",
  birthDate: "",
  age: "",
  gender: "",
  whatsapp: "",
  profession: "",
  allergies: "",
  address: "",
};

export default function AddPatientPage() {
  const [form, setForm] = useState<PatientForm>(initialForm);
  const [message, setMessage] = useState("");

  const updateField = (field: keyof PatientForm, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const calculateAge = (birthDate: string) => {
    if (!birthDate) {
      return "";
    }

    const today = new Date();
    const birth = new Date(`${birthDate}T00:00:00`);

    if (Number.isNaN(birth.getTime()) || birth > today) {
      return "";
    }

    let age = today.getFullYear() - birth.getFullYear();

    const monthDifference = today.getMonth() - birth.getMonth();
    const dayDifference = today.getDate() - birth.getDate();

    if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
      age -= 1;
    }

    return String(age);
  };

  const handleBirthDateChange = (event: ChangeEvent<HTMLInputElement>) => {
    const birthDate = event.target.value;
    const age = calculateAge(birthDate);

    setForm((current) => ({
      ...current,
      birthDate,
      age,
    }));
  };

  const handleReset = () => {
    setForm(initialForm);
    setMessage("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const requiredFields = [form.name, form.birthDate, form.age, form.gender, form.whatsapp, form.profession, form.allergies, form.address];

    if (requiredFields.some((field) => !field.trim())) {
      setMessage("Semua kolom wajib diisi.");
      return;
    }

    console.log("Data pasien baru:", form);
    setMessage("Data pasien berhasil disimpan.");
  };

  return (
    <div className="max-w-[1050px]">
      <div className="mb-7">
        <Link href="/pasien" className="mb-5 flex w-fit items-center gap-2 text-sm font-semibold text-[#4169b1] transition hover:text-[#284a85]">
          <FiArrowLeft size={17} />
          Kembali
        </Link>

        <h1 className="text-[32px] font-bold leading-tight text-[#12233f]">Tambah Pasien Baru</h1>

        <p className="mt-2 max-w-[680px] text-sm leading-6 text-[#313846]">
          Masukkan informasi pasien baru dengan lengkap dan benar. Kolom bertanda <span className="font-bold">(*)</span> wajib diisi.
        </p>
      </div>

      <div className="relative overflow-hidden rounded-[28px] bg-white px-10 py-9 shadow-sm">
        <form onSubmit={handleSubmit}>
          <div className="grid gap-x-16 gap-y-6 md:grid-cols-2">
            {/* Kolom kiri */}
            <div className="space-y-5">
              <FormField label="Nama lengkap" required>
                <input type="text" value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Contoh: Andi Saputra" className={inputClass} />
              </FormField>

              <FormField label="Tanggal lahir" required>
                <input type="date" value={form.birthDate} onChange={handleBirthDateChange} max={new Date().toISOString().split("T")[0]} className={inputClass} />
              </FormField>

              <div className="rounded-md bg-[#dbe9ff] p-2">
                <FormField label="Usia (tahun)">
                  <input type="text" value={form.age} readOnly placeholder="-" className="h-11 w-full cursor-not-allowed rounded-md border border-[#a7c8ff] bg-[#dbe9ff] px-4 text-sm font-medium text-[#263244] outline-none" />
                </FormField>
              </div>

              <FormField label="Jenis kelamin" required>
                <select value={form.gender} onChange={(event) => updateField("gender", event.target.value)} className={`${inputClass} ${!form.gender ? "text-[#9ca3af]" : ""}`}>
                  <option value="">Pilih</option>
                  <option value="Laki - Laki">Laki - Laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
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
                <input type="text" value={form.profession} onChange={(event) => updateField("profession", event.target.value)} placeholder="Contoh: Guru" className={inputClass} />
              </FormField>

              <FormField label="Alergi / pantangan" required>
                <textarea value={form.allergies} onChange={(event) => updateField("allergies", event.target.value)} placeholder="Contoh: alergi udang, pantang gorengan" rows={3} className={`${inputClass} h-auto resize-none py-3`} />
              </FormField>

              <FormField label="Alamat" required>
                <textarea value={form.address} onChange={(event) => updateField("address", event.target.value)} placeholder="Contoh: Jl. Melati No. 12, Tangerang" rows={3} className={`${inputClass} h-auto resize-none py-3`} />
              </FormField>
            </div>
          </div>

          {message && <div className={`mt-6 rounded-md px-4 py-3 text-sm ${message.includes("berhasil") ? "border border-green-200 bg-green-50 text-green-700" : "border border-red-200 bg-red-50 text-red-700"}`}>{message}</div>}

          <div className="mt-10 flex flex-wrap justify-end gap-4">
            <button type="submit" className="flex h-11 items-center justify-center gap-2 rounded-md border border-[#8ab8ff] bg-[#e6efff] px-6 text-sm font-semibold text-[#31598d] transition hover:bg-[#d5e4ff]">
              <FiSave size={17} />
              Simpan Data
            </button>

            <button type="button" onClick={handleReset} className="flex h-11 items-center justify-center gap-2 rounded-md border border-[#bfc3c9] bg-[#f4f4f4] px-6 text-sm font-semibold text-[#8b8b8b] transition hover:bg-[#e9e9e9]">
              <FiRefreshCw size={17} />
              Kosongkan Form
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
