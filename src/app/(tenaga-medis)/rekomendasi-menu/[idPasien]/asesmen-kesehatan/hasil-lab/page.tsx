"use client";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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

type PatientLite = {
  patient_name: string;
};

function StepperRow() {
  return (
    <div className="flex w-full items-center justify-center">
      {steps.map((step, index) => (
        <div key={step.number} className="flex flex-1 items-center last:flex-none">
          <div className="flex w-[110px] flex-col items-center">
            {step.labelPos === "top" && (
              <span className="mb-2 text-center text-sm font-medium text-black">
                {step.label}
              </span>
            )}

            {step.labelPos !== "top" && <div className="h-[22px]" />}

            <div
              className={`flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#D3DAFA] ${
                step.number === currentStep ? "border-[3px] border-[#001453]" : ""
              }`}
            >
              <span className="text-2xl font-medium text-black">{step.number}</span>
            </div>

            {step.labelPos === "bottom" && (
              <span className="mt-2 text-center text-sm font-medium text-black">
                {step.label}
              </span>
            )}

            {step.labelPos !== "bottom" && <div className="h-[22px]" />}
          </div>

          {index < steps.length - 1 && <div className="h-[3px] flex-1 bg-[#001453]" />}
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
    <button type="button" onClick={onChange} className="flex gap-4 items-center group text-left">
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
  value,
  onChange,
  error,
}: {
  label: string;
  required?: boolean;
  placeholder?: string;
  yellow?: boolean;
  tall?: boolean;
  value: string;
  onChange: (v: string) => void;
  error?: boolean;
}) {
  const borderClass = error
    ? "border-[#ec4949] focus:border-[#ec4949]"
    : yellow
    ? "bg-[#fff6d0] border-[#fee99b] focus:border-[#b78e05]"
    : "bg-white border-[#d9d9d9] focus:border-[#001a42]";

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
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full rounded-[10px] border-[3px] px-4 py-3 font-['Poppins',sans-serif] text-base text-black resize-none outline-none transition-colors ${
            error ? "border-[#ec4949]" : "border-[#d9d9d9] bg-white focus:border-[#001a42]"
          }`}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full h-[52px] rounded-[10px] border-[3px] px-4 font-['Poppins',sans-serif] text-base outline-none transition-colors ${
            yellow ? "bg-[#fff6d0]" : "bg-white"
          } ${borderClass}`}
        />
      )}
    </div>
  );
}

function BloodPressureField({
  sistol,
  diastol,
  onChangeSistol,
  onChangeDiastol,
}: {
  sistol: string;
  diastol: string;
  onChangeSistol: (v: string) => void;
  onChangeDiastol: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <label className="font-['Poppins',sans-serif] font-medium text-lg text-black leading-normal">
        Tekanan Darah
      </label>
      <div className="flex items-center gap-3">
        <input
          type="text"
          maxLength={3}
          value={sistol}
          onChange={(e) => onChangeSistol(e.target.value)}
          className="w-14 h-11 rounded-[10px] border-[3px] border-[#d9d9d9] bg-white text-center font-['Poppins',sans-serif] text-lg outline-none focus:border-[#001a42] transition-colors"
        />
        <span className="font-['Poppins',sans-serif] font-medium text-xl text-black">/</span>
        <input
          type="text"
          maxLength={3}
          value={diastol}
          onChange={(e) => onChangeDiastol(e.target.value)}
          className="w-14 h-11 rounded-[10px] border-[3px] border-[#d9d9d9] bg-white text-center font-['Poppins',sans-serif] text-lg outline-none focus:border-[#001a42] transition-colors"
        />
      </div>
    </div>
  );
}

function CheckupDateField({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  error?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const displayText = value
    ? new Date(value).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : null;

  const openPicker = () => {
    const input = inputRef.current;

    if (!input) return;

    try {
      if ("showPicker" in HTMLInputElement.prototype) {
        input.showPicker();
      } else {
        input.focus();
        input.click();
      }
    } catch (error) {
      console.error("Gagal membuka kalender:", error);
      input.focus();
    }
  };

  return (
    <div
      className={`relative flex items-center gap-3 h-[52px] rounded-[10px] border-2 bg-white px-4 transition-colors ${
        error
          ? "border-[#ec4949]"
          : "border-[#b9d4fd] hover:border-[#001a42]"
      }`}
    >
      <Calendar size={20} color="#001A42" />

      <span
        className={`font-['Poppins',sans-serif] font-medium text-base ${
          displayText ? "text-black" : "text-[#b1b1b1]"
        }`}
      >
        {displayText || (
          <>
            Checkup berikutnya{" "}
            <span className="text-[#ff2a2a]">*</span>
          </>
        )}
      </span>

      <ChevronDown
        size={20}
        color="#001A42"
        className="ml-auto"
      />

      {/* Tombol transparan untuk membuka kalender */}
      <button
        type="button"
        onClick={openPicker}
        className="absolute inset-0 z-20 w-full h-full cursor-pointer"
        aria-label="Pilih tanggal checkup"
      />

      {/* Native date picker */}
      <input
        ref={inputRef}
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute w-0 h-0 opacity-0 pointer-events-none"
        tabIndex={-1}
      />
    </div>
  );
}

export default function App() {
  const router = useRouter();
  const params = useParams();
  const idPasien = params.idPasien as string;

  const [patient, setPatient] = useState<PatientLite | null>(null);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [validationError, setValidationError] = useState<string[] | null>(null);

  const [form, setForm] = useState({
    hba1c: "",
    gdp: "",
    gds: "",
    gd2pp: "",
    komplikasi: "",
    sgot: "",
    sgpt: "",
    ureum: "",
    kreatinin: "",
  });
  const [sistol, setSistol] = useState("");
  const [diastol, setDiastol] = useState("");
  const [checkupDate, setCheckupDate] = useState("");

  const toggle = (id: string) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  const setField = (key: keyof typeof form) => (v: string) =>
    setForm((prev) => ({ ...prev, [key]: v }));

  // Ambil nama pasien buat judul halaman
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

  const handleSubmit = () => {
    setSubmitAttempted(true);

    const missing: string[] = [];
    if (!form.hba1c.trim()) missing.push("HBA1C");
    if (!form.gdp.trim()) missing.push("Gula Darah Puasa (GDP)");
    if (!checkupDate) missing.push("Checkup berikutnya");

    if (missing.length > 0) {
      setValidationError(missing);
      return;
    }

    setValidationError(null);

    // TODO: sambungkan ke endpoint simpan hasil lab / generate meal plan
    // begitu tersedia — nama field di payload ini masih perlu disesuaikan
    // dengan skema backend yang sebenarnya (belum ada di kode yang dikasih).
    const payload = {
      patient_id: idPasien,
      conditions: Object.keys(checked).filter((k) => checked[k]),
      hba1c: form.hba1c,
      fasting_blood_glucose: form.gdp,
      glucose_random: form.gds,
      two_hour_postprandial_glucose: form.gd2pp,
      complications: form.komplikasi,
      blood_pressure_systolic: sistol,
      blood_pressure_diastolic: diastol,
      sgot: form.sgot,
      sgpt: form.sgpt,
      ureum: form.ureum,
      creatinine: form.kreatinin,
      next_checkup_date: checkupDate,
    };

    console.log("payload siap dikirim:", payload);
  };

  return (
    <div className="min-h-screen w-full font-['Poppins',sans-serif]" style={{ background: "#f9f9ff" }}>
      {/* Validation popup */}
      {validationError && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/30 px-4">
          <div className="w-full max-w-[430px] rounded-[20px] bg-white px-7 py-6 shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ffe0e0] text-[#ec4949]">
                <span className="text-[22px] font-bold">!</span>
              </div>
              <h2 className="font-['Poppins',sans-serif] text-[21px] font-semibold text-[#001c37]">
                Belum Lengkap
              </h2>
            </div>

            <div className="mt-5 ml-[64px]">
              <p className="font-['Poppins',sans-serif] text-[14px] leading-6 text-[#596579]">
                Mohon lengkapi field berikut sebelum menyimpan:
              </p>
              <ul className="mt-2 list-disc list-inside font-['Poppins',sans-serif] text-[14px] leading-6 text-[#596579]">
                {validationError.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setValidationError(null)}
                className="rounded-[9px] bg-[#4169b1] px-5 py-2.5 font-['Poppins',sans-serif] text-[14px] font-semibold text-white transition-colors hover:bg-[#345796]"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top bar */}
      <div className="relative flex items-center justify-between px-8 pt-6 pb-2">
        <button
          type="button"
          onClick={() => router.back()}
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
          Asesmen Kondisi &nbsp;- Pasien {patient?.patient_name || "..."}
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
        <div className="bg-white rounded-[36px] shadow-md w-full max-w-5xl mx-auto p-8 md:p-12">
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
              <FormField
                label="HBA1C"
                required
                value={form.hba1c}
                onChange={setField("hba1c")}
                error={submitAttempted && !form.hba1c.trim()}
              />
              <FormField
                label="Gula Darah Puasa (GDP)"
                required
                value={form.gdp}
                onChange={setField("gdp")}
                error={submitAttempted && !form.gdp.trim()}
              />
              <FormField
                label="Glukosa Darah Sewaktu (GDS)"
                value={form.gds}
                onChange={setField("gds")}
              />
              <FormField
                label="Gula Darah 2 Jam Post Prandial (GD2PP)"
                value={form.gd2pp}
                onChange={setField("gd2pp")}
              />
              <FormField
                label="Komplikasi"
                placeholder="Contoh: Neuropati"
                tall
                value={form.komplikasi}
                onChange={setField("komplikasi")}
              />
              <BloodPressureField
                sistol={sistol}
                diastol={diastol}
                onChangeSistol={setSistol}
                onChangeDiastol={setDiastol}
              />
            </div>

            {/* Right column — Lab values with yellow card */}
            <div className="flex flex-col gap-6">
              <div className="rounded-[20px] border-2 border-dashed border-[#b78e05] bg-[#fffdf4] p-6 flex flex-col gap-8">
                <FormField label="SGOT" yellow value={form.sgot} onChange={setField("sgot")} />
                <FormField label="SGPT" yellow value={form.sgpt} onChange={setField("sgpt")} />
                <FormField label="Ureum" yellow value={form.ureum} onChange={setField("ureum")} />
                <FormField
                  label="Kreatinin"
                  yellow
                  value={form.kreatinin}
                  onChange={setField("kreatinin")}
                />
              </div>
            </div>
          </div>

          {/* Checkup date */}
          <div className="mt-8 max-w-xs">
            <CheckupDateField
              value={checkupDate}
              onChange={setCheckupDate}
              error={submitAttempted && !checkupDate}
            />
          </div>

          {/* Footer buttons */}
          <div className="flex items-center justify-between mt-12">
            <button
              type="button"
              onClick={() =>
                router.push(`/rekomendasi-menu/${idPasien}/asesmen-kesehatan/profil-kesehatan`)
              }
              className="h-11 px-8 rounded-[10px] border-[3px] border-[#c7c7c7] bg-[#f3f3f3] font-['Poppins',sans-serif] font-medium text-base text-[#9a9a9a] hover:bg-[#e8e8e8] transition-colors"
            >
              PREVIOUS
            </button>
            <button
              type="button"
              onClick={handleSubmit}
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
