"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiEdit2, FiPlus, FiSearch, FiTrash2 } from "react-icons/fi";

interface MedicalWorker {
  id: number;
  name: string;
  email: string;
  healthCenter: string;
}

const initialMedicalWorkers: MedicalWorker[] = [
  {
    id: 1,
    name: "Andi Saputra",
    email: "andi.saputra@xyz.com",
    healthCenter: "Halimun",
  },
  {
    id: 2,
    name: "Dina Amelia",
    email: "dina.amelia@xyz.com",
    healthCenter: "Karet",
  },
  {
    id: 3,
    name: "Budi Santoso",
    email: "budi.santoso@xyz.com",
    healthCenter: "Jatinegara",
  },
  {
    id: 4,
    name: "Siti Nurhaliza",
    email: "siti.nurhaliza@xyz.com",
    healthCenter: "Sudirman",
  },
  {
    id: 5,
    name: "Rina Marlina",
    email: "rina.marlina@xyz.com",
    healthCenter: "Tebet",
  },
];

export default function MedicalWorkersPage() {
  const [medicalWorkers, setMedicalWorkers] = useState<MedicalWorker[]>(initialMedicalWorkers);

  const [search, setSearch] = useState("");

  const [selectedWorker, setSelectedWorker] = useState<MedicalWorker | null>(null);

  const [successMessage, setSuccessMessage] = useState("");

  const filteredWorkers = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) {
      return medicalWorkers;
    }

    return medicalWorkers.filter((worker) => {
      return worker.name.toLowerCase().includes(keyword) || worker.email.toLowerCase().includes(keyword) || worker.healthCenter.toLowerCase().includes(keyword);
    });
  }, [medicalWorkers, search]);

  const handleDelete = () => {
    if (!selectedWorker) {
      return;
    }

    setMedicalWorkers((currentWorkers) => currentWorkers.filter((worker) => worker.id !== selectedWorker.id));

    setSuccessMessage(`Data tenaga medis ${selectedWorker.name} berhasil dihapus.`);

    setSelectedWorker(null);
  };

  return (
    <>
      <div className="max-w-[1050px]">
        {successMessage && (
          <div className="mb-6 flex items-center justify-between rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            <span>{successMessage}</span>

            <button type="button" onClick={() => setSuccessMessage("")} className="font-bold text-green-700" aria-label="Tutup pesan">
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
              placeholder="Cari tenaga medis..."
              className="h-11 w-full rounded-md border border-[#9fc5ff] bg-white pl-10 pr-4 text-sm text-[#374151] outline-none transition placeholder:text-[#a7adb6] focus:border-[#4169b1] focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <Link href="/tenaga-medis/tambah" className="flex h-11 w-fit items-center gap-2 rounded-md bg-[#29282a] px-5 text-sm font-semibold text-white transition hover:bg-black">
            <FiPlus size={17} />
            Tambah Tenaga Medis
          </Link>
        </div>

        {/* Tabel */}
        <div className="mt-8 overflow-hidden rounded-xl border border-[#c7c7c7] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[790px] border-collapse">
              <thead>
                <tr className="border-b border-[#c7c7c7]">
                  <th className="w-[85px] px-5 py-5 text-left text-sm font-semibold text-[#252525]">No</th>

                  <th className="px-5 py-5 text-left text-sm font-semibold text-[#252525]">Nama</th>

                  <th className="px-5 py-5 text-left text-sm font-semibold text-[#252525]">Email</th>

                  <th className="px-5 py-5 text-left text-sm font-semibold text-[#252525]">Asal Puskesmas</th>

                  <th className="w-[190px] px-5 py-5 text-center text-sm font-semibold text-[#252525]">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {filteredWorkers.map((worker, index) => (
                  <tr key={worker.id} className="border-b border-[#d4d4d4] last:border-b-0">
                    <td className="px-5 py-5 text-sm text-[#292929]">{index + 1}</td>

                    <td className="px-5 py-5 text-sm font-medium text-[#292929]">{worker.name}</td>

                    <td className="px-5 py-5 text-sm text-[#292929]">{worker.email}</td>

                    <td className="px-5 py-5 text-sm text-[#292929]">{worker.healthCenter}</td>

                    <td className="px-5 py-5">
                      <div className="flex justify-center gap-3">
                        <Link
                          href={`/tenaga-medis/${worker.id}/edit`}
                          className="flex min-w-[76px] items-center justify-center gap-2 rounded-md border border-[#9fc5ff] bg-[#e6efff] px-4 py-2 text-xs font-semibold text-[#284a85] transition hover:bg-[#d5e4ff]"
                        >
                          <FiEdit2 size={14} />
                          Edit
                        </Link>

                        <button
                          type="button"
                          onClick={() => setSelectedWorker(worker)}
                          className="flex min-w-[82px] items-center justify-center gap-2 rounded-md bg-[#ff5b64] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#eb424d]"
                        >
                          <FiTrash2 size={14} />
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredWorkers.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-12 text-center text-sm text-[#64748b]">
                      Data tenaga medis tidak ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col gap-4 border-t border-[#c7c7c7] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-medium text-[#353535]">
              Menampilkan 1 - {filteredWorkers.length} dari {medicalWorkers.length} data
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
      {selectedWorker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-[420px] rounded-2xl bg-white p-7 shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-500">
              <FiTrash2 size={22} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-[#172033]">Hapus Tenaga Medis?</h2>

            <p className="mt-3 text-sm leading-6 text-[#5f6877]">
              Data tenaga medis <span className="font-semibold text-[#172033]">{selectedWorker.name}</span> akan dihapus. Tindakan ini tidak dapat dibatalkan.
            </p>

            <div className="mt-7 flex justify-end gap-3">
              <button type="button" onClick={() => setSelectedWorker(null)} className="rounded-md border border-[#cbd5e1] bg-white px-5 py-2.5 text-sm font-semibold text-[#475569] transition hover:bg-[#f8fafc]">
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
