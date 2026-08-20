"use client";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";

// ── Types (sesuai response GET /api/patients/:id) ──────────────────────────

type Allergy = {
  allergy_id: number;
  allergen_id: number;
  allergy_name: string;
};

type Patient = {
  patient_id: number;
  medical_record_number: string;
  patient_name: string;
  birth_date: string;
  age: number | null;
  gender: "MALE" | "FEMALE";
  whatsapp_number: string | null;
  occupation: string | null;
  address: string | null;
  allergies: Allergy[];
};

// ── Step indicator ────────────────────────────────────────────────────────────

type StepProps = {
  number: number;
  active?: boolean;
};

function StepCircle({ number, active }: StepProps) {
  return (
    <div
      className={`flex items-center justify-center w-[68px] h-[68px] rounded-full bg-[#D3DAFA] text-[28px] font-semibold font-['Poppins',sans-serif] text-black shrink-0 ${
        active ? "border-[4px] border-[#001453]" : ""
      }`}
    >
      {number}
    </div>
  );
}

function StepConnector() {
  return (
    <div className="flex-1 h-[3px] bg-[#001453] rounded-full mx-1 mt-0.5" />
  );
}

function StepIndicator() {
  return (
    <div className="w-full mb-10">
      <div className="flex items-end mb-2 px-0">
        <div className="w-[68px] shrink-0" />
        <div className="flex-1" />
        <p className="text-[15px] font-medium font-['Poppins',sans-serif] text-black text-center w-[68px] shrink-0">
          Profil<br />Kesehatan
        </p>
        <div className="flex-1" />
        <div className="w-[68px] shrink-0" />
        <div className="flex-1" />
        <p className="text-[15px] font-medium font-['Poppins',sans-serif] text-black text-center w-[68px] shrink-0">
          Meal<br />Plan
        </p>
      </div>

      <div className="flex items-center">
        <StepCircle number={1} active />
        <StepConnector />
        <StepCircle number={2} />
        <StepConnector />
        <StepCircle number={3} />
        <StepConnector />
        <StepCircle number={4} />
      </div>

      <div className="flex items-start mt-2">
        <p className="text-[15px] font-medium font-['Poppins',sans-serif] text-black text-center w-[68px] shrink-0">
          Identitas<br />Pasien
        </p>
        <div className="flex-1" />
        <div className="w-[68px] shrink-0" />
        <div className="flex-1" />
        <p className="text-[15px] font-medium font-['Poppins',sans-serif] text-black text-center w-[68px] shrink-0">
          Hasil<br />Lab
        </p>
        <div className="flex-1" />
        <div className="w-[68px] shrink-0" />
      </div>
    </div>
  );
}

// ── Form field components ─────────────────────────────────────────────────────

function FieldLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <p className="text-[15px] font-medium font-['Poppins',sans-serif] text-black mb-2">
      {children}
      {required && <span className="text-[#ec4949] ml-0.5">*</span>}
    </p>
  );
}

function ReadonlyInput({ value }: { value: string }) {
  return (
    <div className="bg-white border-2 border-[#d9d9d9] rounded-[10px] px-4 py-3 text-[15px] font-medium font-['Poppins',sans-serif] text-black">
      {value || "-"}
    </div>
  );
}

function ReadonlyTextarea({ value }: { value: string }) {
  return (
    <div className="bg-white border-2 border-[#d9d9d9] rounded-[10px] px-4 py-3 text-[15px] font-medium font-['Poppins',sans-serif] text-black min-h-[80px]">
      {value || "-"}
    </div>
  );
}

function AgeField({ value }: { value: string }) {
  return (
    <div className="bg-[#e3eeff] border-2 border-[#cee2ff] rounded-[10px] p-3">
      <p className="text-[15px] font-medium font-['Poppins',sans-serif] text-black mb-2">
        Usia (tahun)
      </p>
      <div className="bg-[#dae9ff] border-2 border-[#bed8ff] rounded-[10px] px-4 py-3 text-[15px] font-medium font-['Poppins',sans-serif] text-black">
        {value || "-"}
      </div>
    </div>
  );
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(iso: string | null | undefined): string {
  if (!iso) return "-";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "-";
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function genderLabel(gender: "MALE" | "FEMALE" | undefined): string {
  if (gender === "MALE") return "Laki-laki";
  if (gender === "FEMALE") return "Perempuan";
  return "-";
}

function genderBadgeColor(gender: "MALE" | "FEMALE" | undefined): string {
  return gender === "MALE" ? "bg-[#3c6fc0]" : "bg-[#c03c75]";
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function App() {
  const router = useRouter();
  const params = useParams();
  const idPasien = params.idPasien as string;

  const [patient, setPatient] = useState<Patient | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!idPasien) return;

    const fetchPatient = async () => {
      setIsLoading(true);
      try {
        const token = localStorage.getItem("accessToken");
        if (!token) {
          console.error("Token tidak ditemukan");
          return;
        }

        const res = await fetch(`http://localhost:7000/api/patients/${idPasien}`, {
          method: "GET",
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
      } finally {
        setIsLoading(false);
      }
    };

    fetchPatient();
  }, [idPasien]);

  const allergyText =
    patient?.allergies && patient.allergies.length > 0
      ? patient.allergies.map((a) => a.allergy_name).join(", ")
      : "-";

  const initial = patient?.patient_name?.trim()?.charAt(0)?.toUpperCase() || "?";

  return (
    <div
      className="min-h-screen bg-[#f9f9ff] font-['Poppins',sans-serif]"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-8">

        {/* ── Header ── */}
        <header className="flex items-center justify-between mb-8">
          <button
            className="flex items-center gap-2 group"
            onClick={() => router.back()}
          >
            <div className="bg-white rounded-full w-10 h-8 flex items-center justify-center shadow-sm">
              <ArrowLeft size={18} className="text-black" />
            </div>
            <span className="text-[16px] font-medium text-black">Keluar</span>
          </button>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-[15px] font-medium text-black leading-tight">Annisa Wijaya</p>
              <p className="text-[11px] font-normal text-gray-500 leading-tight mt-0.5">
                Perawat Puskesmas Halimun
              </p>
            </div>
            <div className="w-[56px] h-[56px] rounded-full overflow-hidden bg-gray-200 shrink-0">
              <img
                src="/images/logo-profil.png"
                alt="logo-profil"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* ── Title ── */}
        <div className="mb-10">
          <h1 className="text-[36px] lg:text-[42px] font-semibold italic text-[#001c37] leading-tight mb-3">
            Asesmen Kondisi &nbsp;- Pasien {patient?.patient_name || "..."}
          </h1>
          <p className="text-[15px] font-normal text-black max-w-[700px] leading-relaxed">
            Tinjau identitas, catat profil kesehatan dan hasil laboratorium pasien sebagai dasar rekomendasi makanan.
          </p>
        </div>

        {/* ── Step indicator ── */}
        <StepIndicator />

        {isLoading && (
          <div className="text-center py-10 text-[15px] text-gray-500">
            Memuat data pasien...
          </div>
        )}

        {!isLoading && patient && (
          <>
            {/* ── Patient card ── */}
            <div className="bg-white border border-[#c2dbff] rounded-[20px] p-6 lg:p-8 mb-10">

              <div className="flex flex-wrap items-start gap-6 mb-8">
                <div className="w-[100px] h-[100px] rounded-full bg-[#fedbfd] flex items-center justify-center shrink-0">
                  <span className="text-[42px] font-bold text-[#d81da3]">{initial}</span>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="bg-[#fedbfd] rounded-[10px] px-4 py-1.5">
                      <span className="text-[36px] font-bold text-[#d81da3] leading-none">
                        {patient.patient_name}
                      </span>
                    </div>
                    <div className={`${genderBadgeColor(patient.gender)} rounded-[15px] px-4 py-1`}>
                      <span className="text-[16px] font-medium text-white">
                        {genderLabel(patient.gender)}
                      </span>
                    </div>
                  </div>

                  <button
                    className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                    onClick={() => {
                      if (!patient.whatsapp_number) return;
                      const phone = patient.whatsapp_number.replace(/^0/, "62");
                      window.open(`https://wa.me/${phone}`, "_blank");
                    }}
                  >
                    <img
                      src="/images/whatsapp.png"
                      alt="WhatsApp"
                      className="w-[28px] h-[28px] object-contain"
                    />
                    <span className="text-[16px] font-medium text-black">Hubungi Pasien</span>
                  </button>
                </div>
              </div>

              {/* Form fields — 3 columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">

                <div className="flex flex-col gap-4">
                  <div>
                    <FieldLabel>Tanggal lahir</FieldLabel>
                    <ReadonlyInput value={formatDate(patient.birth_date)} />
                  </div>
                  <AgeField value={patient.age != null ? String(patient.age) : "-"} />
                </div>

                <div className="flex flex-col gap-4">
                  <div>
                    <FieldLabel required>Alergi / pantangan</FieldLabel>
                    <ReadonlyTextarea value={allergyText} />
                  </div>
                  <div>
                    <FieldLabel required>Alamat</FieldLabel>
                    <ReadonlyTextarea value={patient.address || "-"} />
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <div>
                    <FieldLabel required>Profesi</FieldLabel>
                    <ReadonlyInput value={patient.occupation || "-"} />
                  </div>
                  <div>
                    <FieldLabel required>WhatsApp</FieldLabel>
                    <ReadonlyInput value={patient.whatsapp_number || "-"} />
                  </div>
                </div>

              </div>
            </div>

            {/* ── NEXT button ── */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  router.push(
                    `/rekomendasi-menu/${idPasien}/asesmen-kesehatan/profil-kesehatan`
                  )
                }
                className="bg-[#e7f1ff] border-2 border-[#c6dcff] rounded-[10px] px-8 py-2.5 text-[16px] font-medium text-[#4f7aba] hover:bg-[#d6e7ff] transition-colors"
              >
                NEXT
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}