"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FiEdit2, FiFileText, FiMessageCircle, FiSearch } from "react-icons/fi";

interface Assessment {
  id: number;
  assessmentDate: string;
  bmi: string;
  fastingBloodSugar: string;
  hba1c: string;
  bloodPressure: string;
  category: string;
  nextCheckup: string;
  medicalRecord: string;
}

interface Patient {
  id: number;
  initials: string;
  name: string;
  gender: "Laki - Laki" | "Perempuan";
  birthDate: string;
  age: number;
  allergies: string;
  profession: string;
  address: string;
  whatsapp: string;
  color: "blue" | "pink";
  assessments: Assessment[];
}

const patients: Patient[] = [
  {
    id: 1,
    initials: "JD",
    name: "Andi Saputra",
    gender: "Laki - Laki",
    birthDate: "10/11/1997",
    age: 28,
    allergies: "udang, telur ayam, brokoli",
    profession: "Guru",
    address: "Jl. Melati No. 12, Tangerang",
    whatsapp: "088212216989",
    color: "blue",
    assessments: [
      {
        id: 1,
        assessmentDate: "12 Februari 2026",
        bmi: "25.9",
        fastingBloodSugar: "126 mg/dL",
        hba1c: "7.2%",
        bloodPressure: "130/80",
        category: "Normal",
        nextCheckup: "24 Februari 2026",
        medicalRecord: "rekamMedis120226JD.pdf",
      },
      {
        id: 2,
        assessmentDate: "12 Januari 2026",
        bmi: "25.7",
        fastingBloodSugar: "124 mg/dL",
        hba1c: "7.1%",
        bloodPressure: "128/80",
        category: "Normal",
        nextCheckup: "24 Januari 2026",
        medicalRecord: "rekamMedis120126JD.pdf",
      },
    ],
  },
  {
    id: 2,
    initials: "G",
    name: "Glory",
    gender: "Perempuan",
    birthDate: "10/11/1997",
    age: 28,
    allergies: "udang, telur ayam, brokoli",
    profession: "Pegawai Kantoran",
    address: "Jalan Minangkabau Barat No.50, RT.1/RW.1, Pasar Manggis, Kecamatan Setiabudi, Kota Jakarta Selatan, DKI Jakarta 12970.",
    whatsapp: "088212216989",
    color: "pink",
    assessments: [],
  },
];

export default function PatientDetailPage() {
  const params = useParams<{ id: string }>();

  const patientId = Number(params.id);
  const patient = patients.find((item) => item.id === patientId) ?? patients[0];

  const isBlue = patient.color === "blue";

  return (
    <div className="max-w-[1120px]">
      {/* Profil pasien */}
      <section className="rounded-2xl border border-[#dce5f2] bg-white px-8 py-7 shadow-sm">
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-center">
            <div className={`flex h-[105px] w-[105px] shrink-0 items-center justify-center rounded-full text-2xl font-bold ${isBlue ? "bg-[#d8e8ff] text-[#2459bc]" : "bg-[#f7cdf7] text-[#d227b1]"}`}>{patient.initials}</div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-4">
                <div className={`min-w-[290px] rounded-md px-4 py-1 ${isBlue ? "bg-[#cfe1ff]" : "bg-[#f5c4f4]"}`}>
                  <h2 className={`text-[28px] font-bold ${isBlue ? "text-[#1658d8]" : "text-[#d523af]"}`}>{patient.name}</h2>
                </div>

                <span className={`rounded-full px-4 py-1 text-xs font-semibold text-white ${isBlue ? "bg-[#4169a8]" : "bg-[#c34683]"}`}>{patient.gender}</span>
              </div>

              <a href={`https://wa.me/62${patient.whatsapp.slice(1)}`} target="_blank" rel="noreferrer" className="mt-3 flex w-fit items-center gap-2 text-sm font-medium text-[#26364a]">
                <FiMessageCircle className="text-green-500" />
                Hubungi Pasien
              </a>
            </div>
          </div>

          <div className="grid gap-x-10 gap-y-5 md:grid-cols-[1fr_1fr_0.65fr]">
            <div className="space-y-4">
              <PatientField label="Tanggal lahir" value={patient.birthDate} />

              <div className="rounded-md bg-[#dbe9ff] p-2">
                <PatientField label="Usia (tahun)" value={String(patient.age)} highlighted />
              </div>
            </div>

            <div className="space-y-4">
              <PatientField label="Alergi / pantangan" value={patient.allergies} multiline required />

              <PatientField label="Alamat" value={patient.address} multiline required />
            </div>

            <div className="space-y-4">
              <PatientField label="Profesi" value={patient.profession} required />

              <PatientField label="WhatsApp" value={patient.whatsapp} required />
            </div>
          </div>

          <div className="flex justify-end">
            <Link href={`/pasien/${patient.id}/edit`} className="flex items-center gap-1 rounded-md border border-[#8ab8ff] bg-white px-3 py-2 text-xs font-semibold text-[#31598d]">
              <FiEdit2 size={14} />
              Edit
            </Link>
          </div>
        </div>
      </section>

      {/* Riwayat asesmen */}
      <section className="mt-8">
        <h2 className="text-[25px] font-bold text-[#14507e]">Riwayat Asesmen Kesehatan</h2>

        <div className="relative mt-4 w-full max-w-[305px]">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-black" />

          <input type="search" placeholder="Cari rekam medis" className="h-10 w-full rounded-full border border-[#383838] bg-white pl-11 pr-4 text-sm italic outline-none" />
        </div>

        <div className="mt-6 overflow-hidden rounded-t-xl border border-[#d8e4f5] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] border-collapse">
              <thead className="bg-[#a9cbfa]">
                <tr>
                  <AssessmentHeader>Tanggal Asesmen</AssessmentHeader>
                  <AssessmentHeader>BMI</AssessmentHeader>
                  <AssessmentHeader>GDP</AssessmentHeader>
                  <AssessmentHeader>HBA1c</AssessmentHeader>
                  <AssessmentHeader>Tekanan Darah</AssessmentHeader>
                  <AssessmentHeader>Kategori</AssessmentHeader>
                  <AssessmentHeader>Checkup Berikutnya</AssessmentHeader>
                  <AssessmentHeader>Rekam Medis</AssessmentHeader>
                </tr>
              </thead>

              <tbody>
                {patient.assessments.length > 0 ? (
                  patient.assessments.map((assessment) => (
                    <tr key={assessment.id} className="border-b border-[#edf1f7] last:border-b-0">
                      <AssessmentCell>{assessment.assessmentDate}</AssessmentCell>

                      <AssessmentCell>{assessment.bmi}</AssessmentCell>

                      <AssessmentCell>{assessment.fastingBloodSugar}</AssessmentCell>

                      <AssessmentCell>{assessment.hba1c}</AssessmentCell>

                      <AssessmentCell>{assessment.bloodPressure}</AssessmentCell>

                      <AssessmentCell>
                        <span className="inline-flex min-w-[80px] justify-center rounded-full bg-[#62c957] px-3 py-1 text-[10px] font-semibold text-white">{assessment.category}</span>
                      </AssessmentCell>

                      <AssessmentCell>{assessment.nextCheckup}</AssessmentCell>

                      <AssessmentCell>
                        <button type="button" className="inline-flex items-center gap-1 text-xs text-[#243a57]">
                          <FiFileText />
                          {assessment.medicalRecord}
                        </button>
                      </AssessmentCell>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="h-[280px] text-center text-[24px] font-bold text-black">
                      belum terdapat data kesehatan
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

interface PatientFieldProps {
  label: string;
  value: string;
  required?: boolean;
  multiline?: boolean;
  highlighted?: boolean;
}

function PatientField({ label, value, required = false, multiline = false, highlighted = false }: PatientFieldProps) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-[#252525]">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </p>

      <div className={`w-full rounded-md border px-3 py-2 text-sm text-[#343a44] ${highlighted ? "border-[#a7c8ff] bg-[#dbe9ff]" : "border-[#c5cbd3] bg-white"} ${multiline ? "min-h-[62px]" : "min-h-10"}`}>{value}</div>
    </div>
  );
}

function AssessmentHeader({ children }: { children: React.ReactNode }) {
  return <th className="px-4 py-5 text-left text-xs font-semibold text-[#3c5c80]">{children}</th>;
}

function AssessmentCell({ children }: { children: React.ReactNode }) {
  return <td className="px-4 py-5 text-xs text-[#252525]">{children}</td>;
}
