"use client";
import { useRouter, useParams } from "next/navigation";
import { useState } from "react";
import { Calendar, ChevronDown, ArrowLeft, Check } from "lucide-react";

const steps = [
  { number: 1, label: "Identitas Pasien", labelPos: "bottom" },
  { number: 2, label: "Profil Kesehatan", labelPos: "top" },
  { number: 3, label: "Hasil Lab", labelPos: "bottom" },
  { number: 4, label: "Meal Plan", labelPos: "top" },
];

const currentStep = 3;

const condisiOptions = [
  { id: "anemia", label: "Anemia" },
  { id: "thalasemia", label: "Thalasemia" },
  { id: "hamil", label: "Hamil" },
  { id: "transfusi", label: "Pernah transfusi darah <3 bulan lalu" },
  { id: "hemoglobinopati", label: "Hemoglobinopati" },
  { id: "ginjal", label: "Gangguan Ginjal Kronik" },
];

function StepCircle({ number, active }: { number: number; active: boolean }) {
  return (
    <div
      className="relative flex items-center justify-center w-[72px] h-[65px] rounded-full shrink-0"
      style={{
        background: "#D3DAFA",
        border: active ? "3px solid #001453" : "none",
      }}
    >
      <span className="font-['Poppins',sans-serif] font-medium text-3xl text-black leading-none">
        {number}
      </span>
    </div>
  );
}

function StepConnector() {
  return (
    <div className="flex-1 h-[3px] rounded-full" style={{ background: "#001453", minWidth: 40 }} />
  );
}

function StepperRow() {
  return (
    <div className="flex w-full items-center justify-center">
      {steps.map((step, index) => (
        <div
          key={step.number}
          className="flex flex-1 items-center last:flex-none"
        >
          <div className="flex w-[110px] flex-col items-center">
            {step.labelPos === "top" && (
              <span className="mb-2 text-center text-sm font-medium text-black">
                {step.label}
              </span>
            )}

            {step.labelPos !== "top" && (
              <div className="h-[22px]" />
            )}

            <div
              className={`flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#D3DAFA] ${
                step.number === currentStep
                  ? "border-[3px] border-[#001453]"
                  : ""
              }`}
            >
              <span className="text-2xl font-medium text-black">
                {step.number}
              </span>
            </div>

            {step.labelPos === "bottom" && (
              <span className="mt-2 text-center text-sm font-medium text-black">
                {step.label}
              </span>
            )}

            {step.labelPos !== "bottom" && (
              <div className="h-[22px]" />
            )}
          </div>

          {index < steps.length - 1 && (
            <div className="h-[3px] flex-1 bg-[#001453]" />
          )}
        </div>
      ))}
    </div>
  );
}

function CheckboxItem({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="flex gap-4 items-center group text-left"
    >
      <span
        className="shrink-0 flex items-center justify-center rounded-[15px] border-[3px] border-[#001a42] bg-white"
        style={{ width: 48, height: 48 }}
      >
        {checked && <Check size={28} strokeWidth={3} color="#001A42" />}
      </span>
      <span className="font-['Poppins',sans-serif] font-normal text-xl text-black leading-normal">
        {label}
      </span>
    </button>
  );
}

function FormField({
  label,
  required,
  placeholder,
  yellow,
  tall,
}: {
  label: string;
  required?: boolean;
  placeholder?: string;
  yellow?: boolean;
  tall?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <label className="font-['Poppins',sans-serif] font-medium text-lg text-black leading-normal">
        {label}
        {required && <span className="text-[#ec4949] ml-1">*</span>}
      </label>
      {tall ? (
        <textarea
          placeholder={placeholder}
          rows={3}
          className="w-full rounded-[10px] border-[3px] border-[#d9d9d9] bg-white px-4 py-3 font-['Poppins',sans-serif] text-base text-[#9b9b9b] resize-none outline-none focus:border-[#001a42] transition-colors"
        />
      ) : (
        <input
          type="text"
          className={`w-full h-[52px] rounded-[10px] border-[3px] px-4 font-['Poppins',sans-serif] text-base outline-none transition-colors ${
            yellow
              ? "bg-[#fff6d0] border-[#fee99b] focus:border-[#b78e05]"
              : "bg-white border-[#d9d9d9] focus:border-[#001a42]"
          }`}
        />
      )}
    </div>
  );
}

function BloodPressureField() {
  return (
    <div className="flex flex-col gap-3 w-full">
      <label className="font-['Poppins',sans-serif] font-medium text-lg text-black leading-normal">
        Tekanan Darah
      </label>
      <div className="flex items-center gap-3">
        <input
          type="text"
          maxLength={3}
          className="w-14 h-11 rounded-[10px] border-[3px] border-[#d9d9d9] bg-white text-center font-['Poppins',sans-serif] text-lg outline-none focus:border-[#001a42] transition-colors"
        />
        <span className="font-['Poppins',sans-serif] font-medium text-xl text-black">/</span>
        <input
          type="text"
          maxLength={3}
          className="w-14 h-11 rounded-[10px] border-[3px] border-[#d9d9d9] bg-white text-center font-['Poppins',sans-serif] text-lg outline-none focus:border-[#001a42] transition-colors"
        />
      </div>
    </div>
  );
}

export default function App() {
  const router = useRouter();
  const params = useParams();

  const idPasien = params.idPasien as string;
  
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div
      className="min-h-screen w-full font-['Poppins',sans-serif]"
      style={{ background: "#f9f9ff" }}
    >
      {/* Top bar */}
      <div className="relative flex items-center justify-between px-8 pt-6 pb-2">
        <button
          type="button"
          className="flex items-center gap-2 font-['Poppins',sans-serif] font-medium text-base text-black hover:opacity-70 transition-opacity"
        >
          <span className="flex items-center justify-center bg-white rounded-full w-10 h-8">
            <ArrowLeft size={20} />
          </span>
          Keluar
        </button>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="font-['Poppins',sans-serif] font-medium text-base text-black leading-tight">
              Annisa Wijaya
            </p>
            <p className="font-['Poppins',sans-serif] font-normal text-xs text-black leading-tight">
              Perawat Puskesmas Halimun
            </p>
          </div>
          <div
            className="rounded-full overflow-hidden flex items-center justify-center text-white font-semibold text-lg shrink-0"
            style={{ width: 56, height: 56, background: "#001a42" }}
          >
            AW
          </div>
        </div>
      </div>

      {/* Page title */}
      <div className="px-8 pt-4 pb-2 max-w-4xl">
        <h1
          className="font-['Poppins',sans-serif] font-semibold italic text-3xl md:text-4xl leading-tight"
          style={{ color: "#001c37" }}
        >
          Asesmen Kondisi &nbsp;- Pasien XYZ
        </h1>
        <p className="font-['Poppins',sans-serif] font-normal text-sm text-black mt-2 max-w-2xl">
          Tinjau identitas, catat profil kesehatan dan hasil laboratorium pasien sebagai dasar
          rekomendasi makanan.
        </p>
      </div>

      {/* Stepper */}
      <div className="px-8 pt-6 pb-4 max-w-5xl">
        <StepperRow />
      </div>

      {/* Main card */}
      <div className="px-8 pb-12">
        <div
          className="bg-white rounded-[45px] shadow-md w-full max-w-5xl mx-auto px-8 md:px-16 py-12"
        >
          {/* Kondisi Pasien */}
          <section className="mb-10">
            <h2 className="font-['Poppins',sans-serif] font-medium text-xl text-black mb-6">
              Kondisi Pasien
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {condisiOptions.map((opt) => (
                <CheckboxItem
                  key={opt.id}
                  label={opt.label}
                  checked={!!checked[opt.id]}
                  onChange={() => toggle(opt.id)}
                />
              ))}
            </div>
          </section>

          {/* Form fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left column */}
            <div className="flex flex-col gap-8">
              <FormField label="HBA1C" required />
              <FormField label="Gula Darah Puasa (GDP)" required />
              <FormField label="Glukosa Darah Sewaktu (GDS)" />
              <FormField label="Gula Darah 2 Jam Post Prandial (GD2PP)" />
              <FormField
                label="Komplikasi"
                placeholder="Contoh: Neuropati"
                tall
              />
              <BloodPressureField />
            </div>

            {/* Right column — Lab values with yellow card */}
            <div className="flex flex-col gap-6">
              <div
                className="rounded-[20px] border-2 border-dashed border-[#b78e05] bg-[#fffdf4] p-6 flex flex-col gap-8"
              >
                <FormField label="SGOT" yellow />
                <FormField label="SGPT" yellow />
                <FormField label="Ureum" yellow />
                <FormField label="Kreatinin" yellow />
              </div>
            </div>
          </div>

          {/* Checkup date */}
          <div className="mt-8 max-w-xs">
            <div
              className="flex items-center gap-3 h-[52px] rounded-[10px] border-2 border-[#b9d4fd] bg-white px-4 cursor-pointer hover:border-[#001a42] transition-colors"
            >
              <Calendar size={20} color="#001A42" />
              <span className="font-['Poppins',sans-serif] font-medium text-base text-[#b1b1b1]">
                Checkup berikutnya <span className="text-[#ff2a2a]">*</span>
              </span>
              <ChevronDown size={20} color="#001A42" className="ml-auto" />
            </div>
          </div>

          {/* Footer buttons */}
          <div className="flex items-center justify-between mt-12">
            <button
              type="button"
              onClick={() =>
                    router.push(
                    `/rekomendasi-menu/${idPasien}/asesmen-kesehatan/profil-kesehatan`
                    )
                }
              className="h-11 px-8 rounded-[10px] border-[3px] border-[#c7c7c7] bg-[#f3f3f3] font-['Poppins',sans-serif] font-medium text-base text-[#9a9a9a] hover:bg-[#e8e8e8] transition-colors"
            >
              PREVIOUS
            </button>
            <button
              type="button"
              className="h-11 px-8 rounded-[10px] border-[3px] border-[#c6dcff] bg-[#e7f1ff] font-['Poppins',sans-serif] font-medium text-base text-[#4f7aba] hover:bg-[#d6e8ff] transition-colors"
            >
              Simpan &amp; Generate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
