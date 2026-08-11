"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useRef, useState } from "react";
import { FiArrowLeft, FiCheck, FiDownload, FiFile, FiRefreshCw, FiSave, FiUpload, FiX } from "react-icons/fi";
import * as XLSX from "xlsx";

type InputMode = "manual" | "import";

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

interface ImportedFood {
  id: number;
  name: string;
  category: string;
  calories: number;
  carbohydrate: number;
  protein: number;
  fat: number;
  fiber: number;
  glycemicIndex: number;
  servingSize: string;
  description: string;
  isValid: boolean;
  error?: string;
}

interface SpreadsheetRow {
  "Nama Makanan"?: unknown;
  Kategori?: unknown;
  "Kalori (kkal)"?: unknown;
  "Karbohidrat (gram)"?: unknown;
  "Protein (gram)"?: unknown;
  "Lemak (gram)"?: unknown;
  "Serat (gram)"?: unknown;
  "Indeks Glikemik"?: unknown;
  "Ukuran Porsi"?: unknown;
  Deskripsi?: unknown;
}

const initialForm: FoodForm = {
  name: "",
  category: "",
  calories: "",
  carbohydrate: "",
  protein: "",
  fat: "",
  fiber: "",
  glycemicIndex: "",
  servingSize: "",
  description: "",
};

const categories = ["Karbohidrat", "Protein", "Sayuran", "Buah", "Lemak Sehat", "Minuman"];

export default function AddFoodPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [inputMode, setInputMode] = useState<InputMode>("manual");

  const [form, setForm] = useState<FoodForm>(initialForm);

  const [message, setMessage] = useState("");
  const [selectedFileName, setSelectedFileName] = useState("");

  const [importedFoods, setImportedFoods] = useState<ImportedFood[]>([]);

  const [isReadingFile, setIsReadingFile] = useState(false);

  const updateField = (field: keyof FoodForm, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const resetManualForm = () => {
    setForm(initialForm);
    setMessage("");
  };

  const resetImportedData = () => {
    setImportedFoods([]);
    setSelectedFileName("");
    setMessage("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleManualSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const requiredFields = [form.name, form.category, form.calories, form.carbohydrate, form.protein, form.fat, form.fiber, form.glycemicIndex, form.servingSize];

    if (requiredFields.some((field) => !field.trim())) {
      setMessage("Semua kolom wajib diisi, kecuali deskripsi.");
      return;
    }

    const glycemicIndex = Number(form.glycemicIndex);

    if (Number.isNaN(glycemicIndex) || glycemicIndex < 0 || glycemicIndex > 100) {
      setMessage("Indeks glikemik harus berada antara 0 sampai 100.");
      return;
    }

    console.log("Data makanan manual:", form);

    setMessage("Data makanan berhasil disimpan.");
    setForm(initialForm);
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setMessage("");
    setImportedFoods([]);
    setSelectedFileName(file.name);
    setIsReadingFile(true);

    try {
      const extension = file.name.split(".").pop()?.toLowerCase();

      const allowedExtensions = ["csv", "xlsx", "xls"];

      if (!extension || !allowedExtensions.includes(extension)) {
        throw new Error("Format file harus CSV, XLS, atau XLSX.");
      }

      const arrayBuffer = await file.arrayBuffer();

      const workbook = XLSX.read(arrayBuffer, {
        type: "array",
      });

      const firstSheetName = workbook.SheetNames[0];

      if (!firstSheetName) {
        throw new Error("File tidak memiliki lembar data.");
      }

      const worksheet = workbook.Sheets[firstSheetName];

      const rows = XLSX.utils.sheet_to_json<SpreadsheetRow>(worksheet, {
        defval: "",
        raw: false,
      });

      if (rows.length === 0) {
        throw new Error("File tidak memiliki data makanan.");
      }

      const convertedFoods = rows.map((row, index) => convertSpreadsheetRow(row, index));

      setImportedFoods(convertedFoods);

      const invalidCount = convertedFoods.filter((food) => !food.isValid).length;

      if (invalidCount > 0) {
        setMessage(`${invalidCount} baris memiliki data yang belum valid. Perbaiki file lalu unggah kembali.`);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "File gagal dibaca.";

      setMessage(errorMessage);
      setImportedFoods([]);
    } finally {
      setIsReadingFile(false);
    }
  };

  const handleImportSubmit = () => {
    setMessage("");

    if (importedFoods.length === 0) {
      setMessage("Pilih file CSV atau Excel terlebih dahulu.");
      return;
    }

    const invalidFoods = importedFoods.filter((food) => !food.isValid);

    if (invalidFoods.length > 0) {
      setMessage("Masih terdapat data yang belum valid. Perbaiki file sebelum disimpan.");
      return;
    }

    console.log("Data makanan hasil import:", importedFoods);

    setMessage(`${importedFoods.length} data makanan berhasil diimport.`);

    setImportedFoods([]);
    setSelectedFileName("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const downloadCsvTemplate = () => {
    const templateRows = [
      ["Nama Makanan", "Kategori", "Kalori (kkal)", "Karbohidrat (gram)", "Protein (gram)", "Lemak (gram)", "Serat (gram)", "Indeks Glikemik", "Ukuran Porsi", "Deskripsi"],
      ["Nasi Merah", "Karbohidrat", "110", "23", "2.6", "0.9", "1.8", "50", "100 gram", "Sumber karbohidrat kompleks"],
    ];

    const worksheet = XLSX.utils.aoa_to_sheet(templateRows);

    const csv = XLSX.utils.sheet_to_csv(worksheet);

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "template-import-data-makanan.csv";

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1100px]">
      <div className="mb-8">
        <Link href="/makanan" className="mb-5 flex w-fit items-center gap-2 text-sm font-semibold text-[#4169b1] transition hover:text-[#284a85]">
          <FiArrowLeft size={17} />
          Kembali
        </Link>
      </div>

      {/* Pilihan metode input */}
      <div className="mb-7 inline-flex rounded-xl border border-[#cbd9ee] bg-[#edf4ff] p-1">
        <button
          type="button"
          onClick={() => {
            setInputMode("manual");
            setMessage("");
          }}
          className={`rounded-lg px-6 py-3 text-sm font-semibold transition ${inputMode === "manual" ? "bg-white text-[#31598d] shadow-sm" : "text-[#64748b] hover:text-[#31598d]"}`}
        >
          Input Manual
        </button>

        <button
          type="button"
          onClick={() => {
            setInputMode("import");
            setMessage("");
          }}
          className={`rounded-lg px-6 py-3 text-sm font-semibold transition ${inputMode === "import" ? "bg-white text-[#31598d] shadow-sm" : "text-[#64748b] hover:text-[#31598d]"}`}
        >
          Import CSV / Excel
        </button>
      </div>

      {inputMode === "manual" ? (
        <ManualFoodForm form={form} message={message} updateField={updateField} onSubmit={handleManualSubmit} onReset={resetManualForm} />
      ) : (
        <section className="overflow-hidden rounded-xl border border-[#bdd3f3] bg-white">
          <div className="flex flex-col gap-4 border-b border-[#d6e2f4] px-8 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[22px] font-bold text-[#172033]">Import Data Makanan</h2>

              <p className="mt-1 text-sm text-[#64748b]">Format yang didukung: CSV, XLS, dan XLSX.</p>
            </div>

            <button type="button" onClick={downloadCsvTemplate} className="flex h-10 w-fit items-center gap-2 rounded-md border border-[#8ab8ff] bg-[#e6efff] px-4 text-sm font-semibold text-[#31598d] transition hover:bg-[#d5e4ff]">
              <FiDownload size={16} />
              Download Template CSV
            </button>
          </div>

          <div className="px-8 py-8">
            {/* Area upload */}
            <label htmlFor="foodFile" className="flex min-h-[220px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#9fc5ff] bg-[#f8fbff] px-6 text-center transition hover:bg-[#edf5ff]">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#dceaff] text-[#4169b1]">
                <FiUpload size={25} />
              </div>

              <p className="mt-4 font-semibold text-[#293347]">Klik untuk memilih file</p>

              <p className="mt-2 text-sm text-[#64748b]">Pilih file CSV, XLS, atau XLSX</p>

              {selectedFileName && (
                <div className="mt-4 flex items-center gap-2 rounded-md border border-[#c9daf3] bg-white px-4 py-2 text-sm font-medium text-[#31598d]">
                  <FiFile size={16} />
                  {selectedFileName}
                </div>
              )}
            </label>

            <input ref={fileInputRef} id="foodFile" type="file" accept=".csv,.xls,.xlsx" onChange={handleFileChange} className="hidden" />

            <div className="mt-5 rounded-lg border border-[#dbe5f2] bg-[#f8fbff] p-5">
              <h3 className="text-sm font-bold text-[#293347]">Ketentuan nama kolom</h3>

              <p className="mt-2 text-xs leading-6 text-[#64748b]">Nama Makanan, Kategori, Kalori (kkal), Karbohidrat (gram), Protein (gram), Lemak (gram), Serat (gram), Indeks Glikemik, Ukuran Porsi, dan Deskripsi.</p>
            </div>

            {isReadingFile && (
              <div className="mt-6 flex items-center justify-center gap-3 rounded-lg bg-[#f5f9ff] px-4 py-8 text-sm text-[#4169b1]">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#b8ccea] border-t-[#4169b1]" />
                Membaca file...
              </div>
            )}

            {message && <MessageBox message={message} />}

            {importedFoods.length > 0 && <ImportPreview foods={importedFoods} />}

            <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-[#e2e8f0] pt-6">
              <button type="button" onClick={resetImportedData} className="flex h-11 items-center gap-2 rounded-md border border-[#bfc3c9] bg-[#f4f4f4] px-6 text-sm font-semibold text-[#737373] transition hover:bg-[#e9e9e9]">
                <FiRefreshCw size={17} />
                Bersihkan
              </button>

              <button
                type="button"
                onClick={handleImportSubmit}
                disabled={importedFoods.length === 0 || isReadingFile}
                className="flex h-11 items-center gap-2 rounded-md bg-[#4169b1] px-6 text-sm font-semibold text-white transition hover:bg-[#345796] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FiSave size={17} />
                Simpan Hasil Import
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

interface ManualFoodFormProps {
  form: FoodForm;
  message: string;
  updateField: (field: keyof FoodForm, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
}

function ManualFoodForm({ form, message, updateField, onSubmit, onReset }: ManualFoodFormProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-[#bdd3f3] bg-white">
      <div className="border-b border-[#d6e2f4] px-9 py-6">
        <h2 className="text-[22px] font-bold text-[#172033]">Informasi Makanan</h2>
      </div>

      <form onSubmit={onSubmit} className="px-9 py-8">
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
          <FormField label="Nama Makanan" required>
            <input type="text" value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Contoh: Nasi Merah" className={inputClass} />
          </FormField>

          <FormField label="Kategori" required>
            <select value={form.category} onChange={(event) => updateField("category", event.target.value)} className={inputClass}>
              <option value="">Pilih kategori</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </FormField>

          <NumberInput label="Kalori (kkal)" value={form.calories} placeholder="Contoh: 110" onChange={(value) => updateField("calories", value)} />

          <NumberInput label="Karbohidrat (gram)" value={form.carbohydrate} placeholder="Contoh: 23" onChange={(value) => updateField("carbohydrate", value)} />

          <NumberInput label="Protein (gram)" value={form.protein} placeholder="Contoh: 2.6" onChange={(value) => updateField("protein", value)} />

          <NumberInput label="Lemak (gram)" value={form.fat} placeholder="Contoh: 0.9" onChange={(value) => updateField("fat", value)} />

          <NumberInput label="Serat (gram)" value={form.fiber} placeholder="Contoh: 1.8" onChange={(value) => updateField("fiber", value)} />

          <FormField label="Indeks Glikemik" required>
            <input type="number" min="0" max="100" value={form.glycemicIndex} onChange={(event) => updateField("glycemicIndex", event.target.value)} placeholder="Contoh: 50" className={inputClass} />
          </FormField>

          <FormField label="Ukuran Porsi" required>
            <input type="text" value={form.servingSize} onChange={(event) => updateField("servingSize", event.target.value)} placeholder="Contoh: 100 gram" className={inputClass} />
          </FormField>

          <div className="md:col-span-2">
            <FormField label="Deskripsi">
              <textarea value={form.description} onChange={(event) => updateField("description", event.target.value)} placeholder="Tambahkan deskripsi makanan" rows={4} className={`${inputClass} h-auto resize-none py-3`} />
            </FormField>
          </div>
        </div>

        {message && <MessageBox message={message} />}

        <div className="mt-8 flex justify-end gap-3 border-t border-[#e2e8f0] pt-6">
          <button type="button" onClick={onReset} className="flex h-11 items-center gap-2 rounded-md border border-[#bfc3c9] bg-[#f4f4f4] px-6 text-sm font-semibold text-[#737373] transition hover:bg-[#e9e9e9]">
            <FiRefreshCw size={17} />
            Kosongkan Form
          </button>

          <button type="submit" className="flex h-11 items-center gap-2 rounded-md bg-[#4169b1] px-6 text-sm font-semibold text-white transition hover:bg-[#345796]">
            <FiSave size={17} />
            Simpan Data
          </button>
        </div>
      </form>
    </section>
  );
}

function ImportPreview({ foods }: { foods: ImportedFood[] }) {
  return (
    <div className="mt-7">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-bold text-[#293347]">Preview Data</h3>

        <p className="text-xs text-[#64748b]">{foods.length} baris ditemukan</p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#c7c7c7]">
        <table className="w-full min-w-[1000px] border-collapse">
          <thead className="bg-[#f5f8fc]">
            <tr>
              <PreviewHeader>No</PreviewHeader>
              <PreviewHeader>Nama Makanan</PreviewHeader>
              <PreviewHeader>Kategori</PreviewHeader>
              <PreviewHeader>Kalori</PreviewHeader>
              <PreviewHeader>Karbohidrat</PreviewHeader>
              <PreviewHeader>Protein</PreviewHeader>
              <PreviewHeader>Lemak</PreviewHeader>
              <PreviewHeader>IG</PreviewHeader>
              <PreviewHeader>Status</PreviewHeader>
            </tr>
          </thead>

          <tbody>
            {foods.map((food, index) => (
              <tr key={food.id} className="border-t border-[#e2e8f0]">
                <PreviewCell>{index + 1}</PreviewCell>
                <PreviewCell>{food.name}</PreviewCell>
                <PreviewCell>{food.category}</PreviewCell>
                <PreviewCell>{food.calories}</PreviewCell>
                <PreviewCell>{food.carbohydrate}</PreviewCell>
                <PreviewCell>{food.protein}</PreviewCell>
                <PreviewCell>{food.fat}</PreviewCell>
                <PreviewCell>{food.glycemicIndex}</PreviewCell>

                <PreviewCell>
                  {food.isValid ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      <FiCheck size={13} />
                      Valid
                    </span>
                  ) : (
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                        <FiX size={13} />
                        Tidak Valid
                      </span>

                      <p className="mt-1 max-w-[190px] text-[10px] leading-4 text-red-600">{food.error}</p>
                    </div>
                  )}
                </PreviewCell>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function convertSpreadsheetRow(row: SpreadsheetRow, index: number): ImportedFood {
  const food: ImportedFood = {
    id: index + 1,
    name: stringValue(row["Nama Makanan"]),
    category: stringValue(row.Kategori),
    calories: numberValue(row["Kalori (kkal)"]),
    carbohydrate: numberValue(row["Karbohidrat (gram)"]),
    protein: numberValue(row["Protein (gram)"]),
    fat: numberValue(row["Lemak (gram)"]),
    fiber: numberValue(row["Serat (gram)"]),
    glycemicIndex: numberValue(row["Indeks Glikemik"]),
    servingSize: stringValue(row["Ukuran Porsi"]),
    description: stringValue(row.Deskripsi),
    isValid: true,
  };

  const errors: string[] = [];

  if (!food.name) {
    errors.push("Nama makanan kosong");
  }

  if (!food.category) {
    errors.push("Kategori kosong");
  }

  if (!Number.isFinite(food.calories) || food.calories < 0) {
    errors.push("Kalori tidak valid");
  }

  if (!Number.isFinite(food.carbohydrate) || food.carbohydrate < 0) {
    errors.push("Karbohidrat tidak valid");
  }

  if (!Number.isFinite(food.protein) || food.protein < 0) {
    errors.push("Protein tidak valid");
  }

  if (!Number.isFinite(food.fat) || food.fat < 0) {
    errors.push("Lemak tidak valid");
  }

  if (!Number.isFinite(food.fiber) || food.fiber < 0) {
    errors.push("Serat tidak valid");
  }

  if (!Number.isFinite(food.glycemicIndex) || food.glycemicIndex < 0 || food.glycemicIndex > 100) {
    errors.push("Indeks glikemik harus 0–100");
  }

  if (!food.servingSize) {
    errors.push("Ukuran porsi kosong");
  }

  return {
    ...food,
    isValid: errors.length === 0,
    error: errors.join(", "),
  };
}

function stringValue(value: unknown) {
  if (value === null || value === undefined) {
    return "";
  }

  return String(value).trim();
}

function numberValue(value: unknown) {
  if (value === null || value === undefined || value === "") {
    return Number.NaN;
  }

  const normalized = String(value)
    .replace(",", ".")
    .replace(/[^\d.-]/g, "");

  return Number(normalized);
}

function MessageBox({ message }: { message: string }) {
  const isSuccess = message.includes("berhasil");

  return <div className={`mt-6 rounded-md px-4 py-3 text-sm ${isSuccess ? "border border-green-200 bg-green-50 text-green-700" : "border border-red-200 bg-red-50 text-red-700"}`}>{message}</div>;
}

function NumberInput({ label, value, placeholder, onChange }: { label: string; value: string; placeholder: string; onChange: (value: string) => void }) {
  return (
    <FormField label={label} required>
      <input type="number" min="0" step="0.1" value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className={inputClass} />
    </FormField>
  );
}

function FormField({ label, required = false, children }: { label: string; required?: boolean; children: React.ReactNode }) {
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

function PreviewHeader({ children }: { children: React.ReactNode }) {
  return <th className="px-4 py-4 text-left text-xs font-semibold text-[#293347]">{children}</th>;
}

function PreviewCell({ children }: { children: React.ReactNode }) {
  return <td className="px-4 py-4 text-xs text-[#374151]">{children}</td>;
}

const inputClass = "h-11 w-full rounded-md border border-[#c5cbd3] bg-white px-4 text-sm text-[#263244] outline-none transition placeholder:text-[#a8adb5] focus:border-[#4169b1] focus:ring-2 focus:ring-blue-100";
