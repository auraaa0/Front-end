"use client";
import { useRouter, useParams } from "next/navigation";
import svgPaths from "@/imports/RekomendasiMenuMakanan/svg-ltseqt8qco";
import { useEffect, useState } from "react";

const steps = [
  { num: 1, label: "Identitas Pasien", labelPos: "bottom" },
  { num: 2, label: "Profil Kesehatan", labelPos: "top", active: true },
  { num: 3, label: "Hasil Lab", labelPos: "bottom" },
  { num: 4, label: "Meal Plan", labelPos: "top" },
];

function StepCircle({ num, active }: { num: number; active?: boolean }) {
  return (
    <div className="relative flex-shrink-0 w-[72px] h-[65px] flex items-center justify-center">
      <svg
        width="72"
        height="65"
        viewBox="0 0 90 81"
        fill="none"
        className="absolute inset-0 w-full h-full"
      >
        {active ? (
          <path d={svgPaths.p45c8ff0} fill="#D3DAFA" stroke="#001453" strokeWidth="3" />
        ) : (
          <ellipse cx="45" cy="40.5" fill="#D3DAFA" rx="45" ry="40.5" />
        )}
      </svg>
      <span
        className="relative z-10 font-['Poppins',sans-serif] font-medium text-black"
        style={{ fontSize: "28px" }}
      >
        {num}
      </span>
    </div>
  );
}

function StepProgress() {
  return (
    <div className="w-full max-w-5xl mx-auto px-4">
      <div className="relative flex items-center justify-between">
        {steps.map((step, i) => (
          <div key={step.num} className="relative flex-1 flex flex-col items-center">
            <div className="h-7 flex items-end mb-2">
              {step.labelPos === "top" && (
                <span className="font-['Poppins',sans-serif] font-medium text-sm md:text-base text-black whitespace-nowrap">
                  {step.label}
                </span>
              )}
            </div>

            <div className="flex items-center w-full">
              {i > 0 && (
                <div className="flex-1 h-[3px] bg-[#001453] rounded-full -mr-1" />
              )}
              <StepCircle num={step.num} active={step.active} />
              {i < steps.length - 1 && (
                <div className="flex-1 h-[3px] bg-[#001453] rounded-full -ml-1" />
              )}
            </div>

            <div className="h-7 flex items-start mt-2">
              {step.labelPos === "bottom" && (
                <span className="font-['Poppins',sans-serif] font-medium text-sm md:text-base text-black whitespace-nowrap">
                  {step.label}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FormField({
  label,
  placeholder,
  required,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-['Poppins',sans-serif] font-medium text-black text-base">
        {label}
        {required && <span className="text-[#ec4949] ml-1">*</span>}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full h-[52px] px-4
          bg-white border-2 border-[#d9d9d9] rounded-[10px]
          font-['Poppins',sans-serif] font-medium text-[#9b9b9b] text-base
          placeholder:text-[#9b9b9b] text-black
          focus:outline-none focus:border-[#bed8ff]
          transition-colors
        "
      />
    </div>
  );
}

function SelectField({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-['Poppins',sans-serif] font-medium text-black text-base">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full h-[52px] px-4
          bg-white border-2 border-[#d9d9d9] rounded-[10px]
          font-['Poppins',sans-serif] font-medium text-base
          appearance-none cursor-pointer
          focus:outline-none focus:border-[#bed8ff]
          transition-colors
        "
        style={{ color: value ? "#000" : "#9b9b9b" }}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        <option value="sedentary">Sedentary (tidak aktif)</option>
        <option value="light">Ringan (olahraga 1-3x/minggu)</option>
        <option value="moderate">Sedang (olahraga 3-5x/minggu)</option>
        <option value="active">Aktif (olahraga 6-7x/minggu)</option>
        <option value="very_active">Sangat Aktif (kerja fisik berat)</option>
      </select>
    </div>
  );
}

function CalcField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-['Poppins',sans-serif] font-medium text-black text-base">
        {label}
      </label>
      <div className="w-full h-[52px] px-4 bg-[#dae9ff] border-2 border-[#bed8ff] rounded-[10px] flex items-center">
        <span className="font-['Poppins',sans-serif] font-medium text-[#9b9b9b] text-base">
          {value || "-"}
        </span>
      </div>
    </div>
  );
}

type PatientLite = {
  patient_name: string;
  age: number | null;
  gender: "MALE" | "FEMALE";
};

export default function App() {
  const router = useRouter();
  const params = useParams();
  const idPasien = params.idPasien as string;

  const [patient, setPatient] = useState<PatientLite | null>(null);

  const [aktivitas, setAktivitas] = useState("");
  const [beratBadan, setBeratBadan] = useState("");
  const [tinggiBadan, setTinggiBadan] = useState("");

  // Ambil data pasien (nama, usia, gender) buat judul & rumus BMR
  useEffect(() => {
    if (!idPasien) return;

    const fetchPatient = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        if (!token) {
          console.error("Token tidak ditemukan");
          return;
        }

        const res = await fetch(`http://localhost:7000/api/patients/${idPasien}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const result = await res.json();

        if (!res.ok) {
          console.error("Gagal mengambil pasien:", result);
          return;
        }

        setPatient(result.data);
      } catch (error) {
        console.error("Fetch patient error:", error);
      }
    };

    fetchPatient();
  }, [idPasien]);

  const bmi =
    beratBadan && tinggiBadan
      ? (
          parseFloat(beratBadan) /
          Math.pow(parseFloat(tinggiBadan) / 100, 2)
        ).toFixed(1)
      : "";

  const activityMultipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };

  // FIX: pakai state (beratBadan/tinggiBadan) dan data pasien (age/gender)
  // sebagai pengganti variabel usia/jenisKelamin/weight/height/age yang
  // sebelumnya gak pernah dideklarasikan.
  const weight = parseFloat(beratBadan);
  const height = parseFloat(tinggiBadan);
  const age = patient?.age ?? null;
  const gender = patient?.gender ?? null;

  const bmrRaw =
    beratBadan && tinggiBadan && age !== null && gender
      ? gender === "MALE"
        ? 66.5 + 13.75 * weight + 5.003 * height - 6.75 * age
        : 655.1 + 9.563 * weight + 1.85 * height - 4.676 * age
      : null;

  const bmr =
    bmrRaw !== null && aktivitas
      ? String(bmrRaw * (activityMultipliers[aktivitas] ?? 1)) + " kcal"
      : bmrRaw !== null
      ? String(bmrRaw) + " kcal"
      : "";

  return (
    <div
      className="min-h-screen w-full font-['Poppins',sans-serif]"
      style={{ background: "#f9f9ff" }}
    >
      {/* Navbar */}
      <header className="w-full px-8 py-4 flex items-center justify-between">
        <button
          className="flex items-center gap-2 group"
          onClick={() =>
            router.push(`/rekomendasi-menu/${idPasien}/asesmen-kesehatan/identitas-pasien`)
          }
        >
          <div className="w-[41px] h-[34px] bg-white rounded-full flex items-center justify-center shadow-sm">
            <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
              <g>
                <path d={svgPaths.p3c439800} fill="black" />
              </g>
            </svg>
          </div>
          <span className="font-['Poppins',sans-serif] font-medium text-black text-base">
            Keluar
          </span>
        </button>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="font-['Poppins',sans-serif] font-medium text-black text-base leading-tight">
              Annisa Wijaya
            </p>
            <p className="font-['Poppins',sans-serif] text-black text-[10px] leading-tight">
              Perawat Puskesmas Halimun
            </p>
          </div>
          <div className="w-[56px] h-[56px] rounded-full overflow-hidden flex-shrink-0">
            <img
              src="/images/logo-profil.png"
              alt="logo-profil"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Page title */}
      <div className="px-8 pt-4 pb-2 max-w-7xl mx-auto">
        <h1
          className="font-['Poppins',sans-serif] font-semibold italic text-[#001c37]"
          style={{ fontSize: "clamp(24px, 3vw, 42px)" }}
        >
          Asesmen Kondisi&nbsp;&nbsp;- Pasien {patient?.patient_name || "..."}
        </h1>
        <p className="font-['Poppins',sans-serif] text-black text-base mt-2 max-w-2xl">
          Tinjau identitas, catat profil kesehatan dan hasil laboratorium pasien
          sebagai dasar rekomendasi makanan.
        </p>
      </div>

      {/* Step progress */}
      <div className="px-8 pt-6 pb-4 max-w-5xl mx-auto">
        <StepProgress />
      </div>

      {/* Main card */}
      <div className="px-6 pb-10 max-w-6xl mx-auto">
        <div className="bg-white rounded-[36px] shadow-[0px_4px_12px_rgba(0,0,0,0.1)] p-8 md:p-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left — form fields */}
            <div className="flex-1 flex flex-col gap-6">
              <SelectField
                label="Tingkat Aktivitas"
                placeholder="Pilih tingkat aktivitas"
                value={aktivitas}
                onChange={setAktivitas}
              />
              <FormField
                label="Berat Badan"
                placeholder="Masukkan berat badan"
                value={beratBadan}
                onChange={setBeratBadan}
              />
              <FormField
                label="Tinggi Badan"
                placeholder="Masukkan tinggi badan"
                value={tinggiBadan}
                onChange={setTinggiBadan}
              />
            </div>

            {/* Right — calculated results */}
            <div className="lg:w-[380px]">
              <div className="bg-[#e3eeff] border-2 border-dashed border-[#cee2ff] rounded-[10px] p-6 flex flex-col gap-6">
                <CalcField label="IMT / BMI" value={bmi} />
                <CalcField label="BMR" value={bmr} />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between mt-12">
            <button
              type="button"
              onClick={() =>
                    router.push(
                    `/rekomendasi-menu/${idPasien}/asesmen-kesehatan/identitas-pasien`
                    )
                }
              className="h-11 px-8 rounded-[10px] border-[3px] border-[#c7c7c7] bg-[#f3f3f3] font-['Poppins',sans-serif] font-medium text-base text-[#9a9a9a] hover:bg-[#e8e8e8] transition-colors"
            >
              PREVIOUS
            </button>
            <button
              onClick={() =>
                router.push(`/rekomendasi-menu/${idPasien}/asesmen-kesehatan/hasil-lab`)
              }
              className="
                h-[43px] px-10 rounded-[10px]
                bg-[#e7f1ff] border-2 border-[#c6dcff]
                font-['Poppins',sans-serif] font-medium text-[#4f7aba] text-base
                hover:bg-[#d8e9ff] transition-colors
              "
            >
              NEXT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}