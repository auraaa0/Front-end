"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { FiArrowLeft, FiSave } from "react-icons/fi";

interface FoodForm {
  name: string;
  category: string;
  calories: string;
  carbohydrate: string;
  protein: string;
  fat: string;
  fiber: string;
  glycemicIndex: string;
  servingSize: string;
  description: string;
}

const initialForm: FoodForm = {
  name: "Nasi Merah",
  category: "Karbohidrat",
  calories: "110",
  carbohydrate: "23",
  protein: "2.6",
  fat: "0.9",
  fiber: "1.8",
  glycemicIndex: "50",
  servingSize: "100 gram",
  description: "Nasi merah sebagai sumber karbohidrat kompleks dengan indeks glikemik yang lebih rendah dibandingkan nasi putih.",
};

export default function EditFoodPage() {
  const [form, setForm] = useState<FoodForm>(initialForm);
  const [message, setMessage] = useState("");

  const updateField = (field: keyof FoodForm, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const requiredFields = [form.name, form.category, form.calories, form.carbohydrate, form.protein, form.fat, form.fiber, form.glycemicIndex, form.servingSize];

    if (requiredFields.some((field) => !field.trim())) {
      setMessage("Semua kolom wajib diisi, kecuali deskripsi.");
      return;
    }

    console.log("Data makanan diperbarui:", form);
    setMessage("Data makanan berhasil diperbarui.");
  };

  return (
    <div className="max-w-[980px]">
      <div className="mb-8">
        <Link href="/makanan" className="mb-5 flex w-fit items-center gap-2 text-sm font-semibold text-[#4169b1] transition hover:text-[#284a85]">
          <FiArrowLeft size={17} />
          Kembali
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#bdd3f3] bg-white">
        <div className="border-b border-[#d6e2f4] px-9 py-6">
          <h2 className="text-[22px] font-bold text-[#172033]">Informasi Makanan</h2>
        </div>

        <form onSubmit={handleSubmit} className="px-9 py-8">
          <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
            <FormField label="Nama Makanan" required>
              <input type="text" value={form.name} onChange={(event) => updateField("name", event.target.value)} className={inputClass} />
            </FormField>

            <FormField label="Kategori" required>
              <select value={form.category} onChange={(event) => updateField("category", event.target.value)} className={inputClass}>
                <option value="">Pilih kategori</option>
                <option value="Karbohidrat">Karbohidrat</option>
                <option value="Protein">Protein</option>
                <option value="Sayuran">Sayuran</option>
                <option value="Buah">Buah</option>
                <option value="Lemak Sehat">Lemak Sehat</option>
                <option value="Minuman">Minuman</option>
              </select>
            </FormField>

            <FormField label="Kalori (kkal)" required>
              <input type="number" min="0" step="0.1" value={form.calories} onChange={(event) => updateField("calories", event.target.value)} className={inputClass} />
            </FormField>

            <FormField label="Karbohidrat (gram)" required>
              <input type="number" min="0" step="0.1" value={form.carbohydrate} onChange={(event) => updateField("carbohydrate", event.target.value)} className={inputClass} />
            </FormField>

            <FormField label="Protein (gram)" required>
              <input type="number" min="0" step="0.1" value={form.protein} onChange={(event) => updateField("protein", event.target.value)} className={inputClass} />
            </FormField>

            <FormField label="Lemak (gram)" required>
              <input type="number" min="0" step="0.1" value={form.fat} onChange={(event) => updateField("fat", event.target.value)} className={inputClass} />
            </FormField>

            <FormField label="Serat (gram)" required>
              <input type="number" min="0" step="0.1" value={form.fiber} onChange={(event) => updateField("fiber", event.target.value)} className={inputClass} />
            </FormField>

            <FormField label="Indeks Glikemik" required>
              <input type="number" min="0" max="100" value={form.glycemicIndex} onChange={(event) => updateField("glycemicIndex", event.target.value)} className={inputClass} />
            </FormField>

            <FormField label="Ukuran Porsi" required>
              <input type="text" value={form.servingSize} onChange={(event) => updateField("servingSize", event.target.value)} className={inputClass} />
            </FormField>

            <div className="md:col-span-2">
              <FormField label="Deskripsi">
                <textarea value={form.description} onChange={(event) => updateField("description", event.target.value)} rows={4} className={`${inputClass} h-auto resize-none py-3`} />
              </FormField>
            </div>
          </div>

          {message && <div className={`mt-6 rounded-md px-4 py-3 text-sm ${message.includes("berhasil") ? "border border-green-200 bg-green-50 text-green-700" : "border border-red-200 bg-red-50 text-red-700"}`}>{message}</div>}

          <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-[#e2e8f0] pt-6">
            <Link href="/makanan" className="flex h-11 items-center justify-center rounded-md border border-[#b8c5d8] bg-white px-6 text-sm font-semibold text-[#46566d] transition hover:bg-[#f5f7fa]">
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
