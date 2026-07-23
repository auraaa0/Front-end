"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiEdit2, FiEye, FiPlus, FiSearch, FiTrash2 } from "react-icons/fi";

interface Patient {
  id: number;
  name: string;
  gender: string;
  age: number;
  diabetesType: string;
  medicalWorker: string;
}

const initialPatients: Patient[] = [
  {
    id: 1,
    name: "Budi Santoso",
    gender: "Laki-laki",
    age: 45,
    diabetesType: "Tipe 2",
    medicalWorker: "Andi Saputra",
  },
  {
    id: 2,
    name: "Siti Aminah",
    gender: "Perempuan",
    age: 38,
    diabetesType: "Tipe 1",
    medicalWorker: "Dina Amelia",
  },
  {
    id: 3,
    name: "Rudi Hartono",
    gender: "Laki-laki",
    age: 52,
    diabetesType: "Tipe 2",
    medicalWorker: "Budi Santoso",
  },
  {
    id: 4,
    name: "Maya Putri",
    gender: "Perempuan",
    age: 30,
    diabetesType: "Gestasional",
    medicalWorker: "Andi Saputra",
  },
];

export default function PatientPage() {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);

  const [search, setSearch] = useState("");

  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const [successMessage, setSuccessMessage] = useState("");

  const filteredPatients = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) {
      return patients;
    }

    return patients.filter((patient) => {
      return patient.name.toLowerCase().includes(keyword) || patient.gender.toLowerCase().includes(keyword) || patient.diabetesType.toLowerCase().includes(keyword) || patient.medicalWorker.toLowerCase().includes(keyword);
    });
  }, [patients, search]);

  const handleDelete = () => {
    if (!selectedPatient) {
      return;
    }

    setPatients((currentPatients) => currentPatients.filter((patient) => patient.id !== selectedPatient.id));

    setSuccessMessage(`Data pasien ${selectedPatient.name} berhasil dihapus.`);

    setSelectedPatient(null);
  };

  return (
    <>
      <div className="max-w-[1050px]">
        {successMessage && (
          <div className="mb-6 flex items-center justify-between rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            <span>{successMessage}</span>

            <button type="button" onClick={() => setSuccessMessage("")} aria-label="Tutup pesan" className="font-bold text-green-700">
              ×
            </button>
          </div>
        )}

        {/* Pencarian dan tombol tambah */}
        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative w-full max-w-[290px]">
            <FiSearch size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9ca3af]" />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari pasien..."
              className="h-11 w-full rounded-md border border-[#9fc5ff] bg-white pl-10 pr-4 text-sm text-[#374151] outline-none transition placeholder:text-[#a7adb6] focus:border-[#4169b1] focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <Link href="/pasien/tambah" className="flex h-11 w-fit items-center gap-2 rounded-md bg-[#29282a] px-5 text-sm font-semibold text-white transition hover:bg-black">
            <FiPlus size={17} />
            Tambah Pasien
          </Link>
        </div>

        {/* Tabel */}
        <div className="mt-8 overflow-hidden rounded-xl border border-[#c7c7c7] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] border-collapse">
              <thead>
                <tr className="border-b border-[#c7c7c7]">
                  <th className="w-[80px] px-5 py-5 text-left text-sm font-semibold text-[#252525]">No</th>

                  <th className="px-5 py-5 text-left text-sm font-semibold text-[#252525]">Nama</th>

                  <th className="px-5 py-5 text-left text-sm font-semibold text-[#252525]">Jenis Kelamin</th>

                  <th className="px-5 py-5 text-left text-sm font-semibold text-[#252525]">Umur</th>

                  <th className="px-5 py-5 text-left text-sm font-semibold text-[#252525]">Tipe Diabetes</th>

                  <th className="px-5 py-5 text-left text-sm font-semibold text-[#252525]">Tenaga Medis</th>

                  <th className="w-[260px] px-5 py-5 text-center text-sm font-semibold text-[#252525]">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {filteredPatients.map((patient, index) => (
                  <tr key={patient.id} className="border-b border-[#d4d4d4] last:border-b-0">
                    <td className="px-5 py-5 text-sm text-[#292929]">{index + 1}</td>

                    <td className="px-5 py-5 text-sm font-medium text-[#292929]">{patient.name}</td>

                    <td className="px-5 py-5 text-sm text-[#292929]">{patient.gender}</td>

                    <td className="px-5 py-5 text-sm text-[#292929]">{patient.age} tahun</td>

                    <td className="px-5 py-5 text-sm text-[#292929]">{patient.diabetesType}</td>

                    <td className="px-5 py-5 text-sm text-[#292929]">{patient.medicalWorker}</td>

                    <td className="px-5 py-5">
                      <div className="flex justify-center gap-3">
                        <Link
                          href={`/pasien/${patient.id}`}
                          aria-label={`Lihat detail ${patient.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-md border border-[#9fc5ff] bg-[#e6efff] text-[#284a85] transition hover:bg-[#d5e4ff]"
                        >
                          <FiEye size={15} />
                        </Link>

                        <Link
                          href={`/pasien/${patient.id}/edit`}
                          className="flex min-w-[76px] items-center justify-center gap-2 rounded-md border border-[#9fc5ff] bg-[#e6efff] px-4 py-2 text-xs font-semibold text-[#284a85] transition hover:bg-[#d5e4ff]"
                        >
                          <FiEdit2 size={14} />
                          Edit
                        </Link>

                        <button
                          type="button"
                          onClick={() => setSelectedPatient(patient)}
                          className="flex min-w-[82px] items-center justify-center gap-2 rounded-md bg-[#ff5b64] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#eb424d]"
                        >
                          <FiTrash2 size={14} />
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredPatients.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-12 text-center text-sm text-[#64748b]">
                      Data pasien tidak ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col gap-4 border-t border-[#c7c7c7] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-medium text-[#353535]">
              Menampilkan 1 - {filteredPatients.length} dari {patients.length} data
            </p>

            <div className="flex items-center gap-2">
              <button type="button" aria-label="Halaman sebelumnya" className="flex h-8 w-8 items-center justify-center rounded-md text-[#333] transition hover:bg-[#edf3ff]">
                <FiChevronLeft size={17} />
              </button>

              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  type="button"
                  className={`flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-xs font-semibold transition ${page === 1 ? "border border-[#8ab8ff] bg-[#cfe1ff] text-[#31598d]" : "text-[#333] hover:bg-[#edf3ff]"}`}
                >
                  {page}
                </button>
              ))}

              <button type="button" aria-label="Halaman selanjutnya" className="flex h-8 w-8 items-center justify-center rounded-md text-[#333] transition hover:bg-[#edf3ff]">
                <FiChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal konfirmasi hapus */}
      {selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-[420px] rounded-2xl bg-white p-7 shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-500">
              <FiTrash2 size={22} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-[#172033]">Hapus Data Pasien?</h2>

            <p className="mt-3 text-sm leading-6 text-[#5f6877]">
              Data pasien <span className="font-semibold text-[#172033]">{selectedPatient.name}</span> akan dihapus. Tindakan ini tidak dapat dibatalkan.
            </p>

            <div className="mt-7 flex justify-end gap-3">
              <button type="button" onClick={() => setSelectedPatient(null)} className="rounded-md border border-[#cbd5e1] bg-white px-5 py-2.5 text-sm font-semibold text-[#475569] transition hover:bg-[#f8fafc]">
                Batal
              </button>

              <button type="button" onClick={handleDelete} className="rounded-md bg-[#ff5b64] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#eb424d]">
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
