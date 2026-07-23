"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FiChevronDown, FiChevronLeft, FiChevronRight, FiDownload, FiEdit2, FiList, FiPlus, FiSearch, FiTrash2 } from "react-icons/fi";

interface Food {
  id: number;
  name: string;
  serving: string;
  category: string;
  calories: number;
  carbohydrate: number;
  protein: number;
  fat: number;
  glycemicIndex: number;
}

type GlycemicFilter = "Semua" | "Rendah" | "Sedang" | "Tinggi";
type NutritionFilter = "protein" | "carbohydrate" | "fat" | null;

const initialFoods: Food[] = [
  {
    id: 1,
    name: "Roti Liwet Spesial",
    serving: "per 1 tusuk",
    category: "Makanan Pokok",
    calories: 320,
    carbohydrate: 55,
    protein: 3,
    fat: 4,
    glycemicIndex: 69,
  },
  {
    id: 2,
    name: "Ayam Pepes",
    serving: "per 1 buah",
    category: "Lauk Hewani",
    calories: 155,
    carbohydrate: 3,
    protein: 18,
    fat: 10,
    glycemicIndex: 38,
  },
  {
    id: 3,
    name: "Cumi Balado",
    serving: "per 1 tusuk",
    category: "Lauk Hewani",
    calories: 308,
    carbohydrate: 5,
    protein: 20,
    fat: 23,
    glycemicIndex: 30,
  },
  {
    id: 4,
    name: "Telur Kecap Khas Manado",
    serving: "per 1 mangkuk",
    category: "Lauk Hewani",
    calories: 192,
    carbohydrate: 1,
    protein: 21,
    fat: 16,
    glycemicIndex: 27,
  },
  {
    id: 5,
    name: "Kacang Merah Orek Khas Jawa",
    serving: "per 150 g",
    category: "Lauk Nabati",
    calories: 119,
    carbohydrate: 16,
    protein: 17,
    fat: 8,
    glycemicIndex: 37,
  },
  {
    id: 6,
    name: "Kacang Hijau Bacem ala Warung",
    serving: "per 1 porsi",
    category: "Lauk Nabati",
    calories: 158,
    carbohydrate: 19,
    protein: 13,
    fat: 8,
    glycemicIndex: 42,
  },
  {
    id: 7,
    name: "Cumi Panggang Khas Padang",
    serving: "per 150 g",
    category: "Lauk Hewani",
    calories: 272,
    carbohydrate: 1,
    protein: 16,
    fat: 11,
    glycemicIndex: 39,
  },
  {
    id: 8,
    name: "Nasi Merah",
    serving: "per 100 g",
    category: "Makanan Pokok",
    calories: 110,
    carbohydrate: 23,
    protein: 2.6,
    fat: 0.9,
    glycemicIndex: 50,
  },
  {
    id: 9,
    name: "Kentang Panggang",
    serving: "per 200 g",
    category: "Makanan Pokok",
    calories: 190,
    carbohydrate: 42,
    protein: 5,
    fat: 0.5,
    glycemicIndex: 65,
  },
  {
    id: 10,
    name: "Alpukat",
    serving: "per 100 g",
    category: "Buah",
    calories: 160,
    carbohydrate: 9,
    protein: 2,
    fat: 15,
    glycemicIndex: 15,
  },
];

export default function FoodPage() {
  const [foods, setFoods] = useState<Food[]>(initialFoods);
  const [search, setSearch] = useState("");
  const [glycemicFilter, setGlycemicFilter] = useState<GlycemicFilter>("Semua");
  const [categoryFilter, setCategoryFilter] = useState("Semua");
  const [nutritionFilter, setNutritionFilter] = useState<NutritionFilter>(null);
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [successMessage, setSuccessMessage] = useState("");

  const categories = useMemo(() => {
    return ["Semua", ...Array.from(new Set(foods.map((food) => food.category)))];
  }, [foods]);

  const filteredFoods = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    return foods.filter((food) => {
      const matchesSearch = !keyword || food.name.toLowerCase().includes(keyword) || food.category.toLowerCase().includes(keyword);

      const matchesCategory = categoryFilter === "Semua" || food.category === categoryFilter;

      const glycemicLevel = getGlycemicLevel(food.glycemicIndex);

      const matchesGlycemic = glycemicFilter === "Semua" || glycemicLevel === glycemicFilter;

      const matchesNutrition = nutritionFilter === null || (nutritionFilter === "protein" && food.protein >= 15) || (nutritionFilter === "carbohydrate" && food.carbohydrate >= 40) || (nutritionFilter === "fat" && food.fat >= 15);

      return matchesSearch && matchesCategory && matchesGlycemic && matchesNutrition;
    });
  }, [foods, search, categoryFilter, glycemicFilter, nutritionFilter]);

  const proteinHighCount = foods.filter((food) => food.protein >= 15).length;

  const carbohydrateHighCount = foods.filter((food) => food.carbohydrate >= 40).length;

  const fatHighCount = foods.filter((food) => food.fat >= 15).length;

  const handleNutritionFilter = (filter: NutritionFilter) => {
    setNutritionFilter((current) => (current === filter ? null : filter));
  };

  const handleDelete = () => {
    if (!selectedFood) {
      return;
    }

    setFoods((current) => current.filter((food) => food.id !== selectedFood.id));

    setSuccessMessage(`Data makanan ${selectedFood.name} berhasil dihapus.`);

    setSelectedFood(null);
  };

  const exportCsv = () => {
    const headers = ["Nama Makanan", "Porsi", "Kategori", "Kalori", "Karbohidrat", "Protein", "Lemak", "Indeks Glikemik"];

    const rows = filteredFoods.map((food) => [food.name, food.serving, food.category, food.calories, food.carbohydrate, food.protein, food.fat, food.glycemicIndex]);

    const csvContent = [headers, ...rows].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "data-makanan.csv";

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="mx-auto w-full max-w-[1280px]">
        <div>
          <h1 className="text-[32px] font-bold text-[#173052]">Manajemen Makanan</h1>

          <p className="mt-1 text-sm text-[#71809a]">
            Basis data nutrisi · <span className="font-bold text-[#39577e]">{foods.length.toLocaleString("id-ID")} makanan terdaftar</span>
          </p>
        </div>

        {successMessage && (
          <div className="mt-5 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            <span>{successMessage}</span>

            <button type="button" onClick={() => setSuccessMessage("")} className="font-bold" aria-label="Tutup pesan">
              ×
            </button>
          </div>
        )}

        {/* Card statistik sekaligus filter */}
        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          <NutritionCard
            title="Protein Tinggi"
            count={proteinHighCount}
            total={foods.length}
            percentage={calculatePercentage(proteinHighCount, foods.length)}
            note="ambang ≥ 15 g"
            accent="blue"
            active={nutritionFilter === "protein"}
            onClick={() => handleNutritionFilter("protein")}
          />

          <NutritionCard
            title="Karbo Tinggi"
            count={carbohydrateHighCount}
            total={foods.length}
            percentage={calculatePercentage(carbohydrateHighCount, foods.length)}
            note="ambang ≥ 40 g"
            accent="orange"
            active={nutritionFilter === "carbohydrate"}
            onClick={() => handleNutritionFilter("carbohydrate")}
          />

          <NutritionCard
            title="Lemak Tinggi"
            count={fatHighCount}
            total={foods.length}
            percentage={calculatePercentage(fatHighCount, foods.length)}
            note="ambang ≥ 15 g"
            accent="red"
            active={nutritionFilter === "fat"}
            onClick={() => handleNutritionFilter("fat")}
          />
        </div>

        {nutritionFilter && (
          <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#d8e5f4] bg-[#f6faff] px-4 py-3 text-sm text-[#526b89]">
            <span>
              Filter aktif: <span className="font-bold text-[#264567]">{nutritionFilter === "protein" ? "Protein Tinggi" : nutritionFilter === "carbohydrate" ? "Karbo Tinggi" : "Lemak Tinggi"}</span>
            </span>

            <button type="button" onClick={() => setNutritionFilter(null)} className="ml-auto text-xs font-bold text-[#4169b1] hover:underline">
              Hapus filter
            </button>
          </div>
        )}

        <section className="mt-6 overflow-hidden rounded-[22px] border border-[#dbe5f2] bg-white shadow-sm">
          {/* Search dan tombol */}
          <div className="flex flex-col gap-4 px-5 pb-4 pt-5 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <FiSearch size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8ca0bc]" />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari nama makanan... (mis. ayam bakar, nasi, jus)"
                className="h-12 w-full rounded-xl border border-[#d8e3f0] bg-[#f9fbfe] pl-12 pr-12 text-sm text-[#334a68] outline-none placeholder:text-[#8999b0] focus:border-[#86afe4] focus:ring-2 focus:ring-blue-100"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 rounded border border-[#d4dfed] px-2 py-0.5 text-xs text-[#8b9cb4]">/</span>
            </div>

            <button type="button" onClick={exportCsv} className="flex h-12 items-center justify-center gap-2 rounded-xl border border-[#d5e1ef] bg-white px-5 text-sm font-semibold text-[#233b5c] transition hover:bg-[#f6f9fd]">
              <FiDownload size={17} />
              Export
            </button>

            <Link href="/makanan/tambah" className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#152a46] px-5 text-sm font-semibold text-white transition hover:bg-[#0e1f36]">
              <FiPlus size={18} />
              Tambah Makanan
            </Link>
          </div>

          {/* Filter tambahan */}
          <div className="flex flex-col gap-4 border-b border-[#e3eaf3] px-5 pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-medium text-[#5e7391]">Indeks Glikemik:</span>

              <div className="flex flex-wrap items-center rounded-xl border border-[#dbe5f2] bg-[#f7faff] p-1">
                {(["Semua", "Rendah", "Sedang", "Tinggi"] as const).map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setGlycemicFilter(filter)}
                    className={`flex h-9 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition ${glycemicFilter === filter ? "bg-white text-[#183252] shadow-sm" : "text-[#627795]"}`}
                  >
                    {filter !== "Semua" && <span className={`h-2 w-2 rounded-full ${filter === "Rendah" ? "bg-green-500" : filter === "Sedang" ? "bg-amber-500" : "bg-red-500"}`} />}

                    {filter}
                  </button>
                ))}
              </div>

              <div className="relative">
                <select
                  value={categoryFilter}
                  onChange={(event) => setCategoryFilter(event.target.value)}
                  className="h-11 appearance-none rounded-xl border border-[#dbe5f2] bg-[#f7faff] pl-4 pr-10 text-sm font-medium text-[#405978] outline-none"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === "Semua" ? "Semua Kategori" : category}
                    </option>
                  ))}
                </select>

                <FiChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#7184a0]" />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <p className="text-sm text-[#687b98]">
                <span className="font-bold text-[#203959]">{filteredFoods.length}</span> hasil
              </p>

              <button type="button" className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dbe5f2] text-[#38516f]" aria-label="Tampilan daftar">
                <FiList size={18} />
              </button>
            </div>
          </div>

          {/* Tabel */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse">
              <thead>
                <tr className="border-b border-[#e4eaf2] bg-[#fbfcfe]">
                  <th className="w-12 px-5 py-4 text-left">
                    <input type="checkbox" className="h-4 w-4 rounded border-[#cad7e6]" />
                  </th>

                  <TableHeader>Nama Makanan</TableHeader>
                  <TableHeader>Kategori</TableHeader>
                  <TableHeader>Kalori</TableHeader>
                  <TableHeader>Karbo</TableHeader>
                  <TableHeader>Protein</TableHeader>
                  <TableHeader>Lemak</TableHeader>
                  <TableHeader>Indeks Glikemik</TableHeader>

                  <th className="w-[110px] px-5 py-4 text-center text-xs font-bold uppercase tracking-wide text-[#72829a]">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {filteredFoods.map((food) => {
                  const level = getGlycemicLevel(food.glycemicIndex);

                  return (
                    <tr key={food.id} className="border-b border-[#e8edf4] last:border-b-0 hover:bg-[#fbfdff]">
                      <td className="px-5 py-4">
                        <input type="checkbox" className="h-4 w-4 rounded border-[#cad7e6]" />
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#1d3453]">{food.name}</p>

                        <p className="mt-1 text-xs text-[#8a9ab0]">{food.serving}</p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-full bg-[#eaf2fd] px-3 py-1 text-xs font-semibold text-[#3c638e]">{food.category}</span>
                      </td>

                      <FoodNumber value={food.calories} unit="kkal" />
                      <FoodNumber value={food.carbohydrate} unit="g" />
                      <FoodNumber value={food.protein} unit="g" />
                      <FoodNumber value={food.fat} unit="g" />

                      <td className="px-5 py-4">
                        <GlycemicBadge value={food.glycemicIndex} level={level} />
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            href={`/makanan/${food.id}/edit`}
                            aria-label={`Edit ${food.name}`}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#b9d2f2] bg-[#eef5ff] text-[#31598d] transition hover:bg-[#dceaff]"
                          >
                            <FiEdit2 size={16} />
                          </Link>

                          <button
                            type="button"
                            onClick={() => setSelectedFood(food)}
                            aria-label={`Hapus ${food.name}`}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-500 transition hover:bg-red-100"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {filteredFoods.length === 0 && (
                  <tr>
                    <td colSpan={9} className="px-5 py-14 text-center text-sm text-[#7889a0]">
                      Tidak ada makanan yang sesuai dengan filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer pagination */}
          <div className="flex flex-col gap-4 border-t border-[#e4eaf2] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#7b8ca4]">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-500" />
              Menampilkan 1 – {filteredFoods.length} dari <span className="font-bold text-[#304b6b]">{foods.length}</span>
            </p>

            <div className="flex items-center gap-2">
              <PaginationButton ariaLabel="Halaman sebelumnya">
                <FiChevronLeft size={16} />
              </PaginationButton>

              {[1, 2, 3, 4, 5].map((page) => (
                <button key={page} type="button" className={`h-9 min-w-9 rounded-lg px-2 text-sm font-semibold transition ${page === 1 ? "bg-[#2f7ee6] text-white shadow-sm" : "text-[#29425f] hover:bg-[#edf3fa]"}`}>
                  {page}
                </button>
              ))}

              <span className="px-1 text-[#667a96]">...</span>

              <button type="button" className="h-9 min-w-9 rounded-lg px-2 text-sm font-semibold text-[#29425f] hover:bg-[#edf3fa]">
                6250
              </button>

              <PaginationButton ariaLabel="Halaman selanjutnya">
                <FiChevronRight size={16} />
              </PaginationButton>
            </div>
          </div>
        </section>
      </div>

      {/* Modal hapus */}
      {selectedFood && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-[420px] rounded-2xl bg-white p-7 shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-500">
              <FiTrash2 size={22} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-[#172033]">Hapus Data Makanan?</h2>

            <p className="mt-3 text-sm leading-6 text-[#5f6877]">
              Data makanan <span className="font-semibold text-[#172033]">{selectedFood.name}</span> akan dihapus. Tindakan ini tidak dapat dibatalkan.
            </p>

            <div className="mt-7 flex justify-end gap-3">
              <button type="button" onClick={() => setSelectedFood(null)} className="rounded-lg border border-[#cbd5e1] bg-white px-5 py-2.5 text-sm font-semibold text-[#475569] hover:bg-[#f8fafc]">
                Batal
              </button>

              <button type="button" onClick={handleDelete} className="rounded-lg bg-[#ef4444] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#dc2626]">
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function calculatePercentage(count: number, total: number) {
  if (total === 0) {
    return 0;
  }

  return Math.round((count / total) * 100);
}

function getGlycemicLevel(value: number): Exclude<GlycemicFilter, "Semua"> {
  if (value <= 55) {
    return "Rendah";
  }

  if (value <= 69) {
    return "Sedang";
  }

  return "Tinggi";
}

function NutritionCard({
  title,
  count,
  total,
  percentage,
  note,
  accent,
  active,
  onClick,
}: {
  title: string;
  count: number;
  total: number;
  percentage: number;
  note: string;
  accent: "blue" | "orange" | "red";
  active: boolean;
  onClick: () => void;
}) {
  const accentClasses = {
    blue: {
      ring: "border-[#d9e8fb]",
      progress: "border-t-[#2f7ed8]",
      text: "text-[#2f7ed8]",
      filter: "text-[#5594df]",
      activeBorder: "border-[#2f7ed8]",
      activeBackground: "bg-[#f3f8ff]",
    },
    orange: {
      ring: "border-[#f9ead2]",
      progress: "border-t-[#ee9700]",
      text: "text-[#ee9700]",
      filter: "text-[#e3a141]",
      activeBorder: "border-[#ee9700]",
      activeBackground: "bg-[#fffaf0]",
    },
    red: {
      ring: "border-[#fae0e0]",
      progress: "border-t-[#e12b2b]",
      text: "text-[#e12b2b]",
      filter: "text-[#e66363]",
      activeBorder: "border-[#e12b2b]",
      activeBackground: "bg-[#fff6f6]",
    },
  };

  const style = accentClasses[accent];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex w-full items-center gap-4 rounded-[18px] border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
        active ? `${style.activeBorder} ${style.activeBackground} ring-2 ring-offset-1` : "border-[#dce6f2]"
      }`}
    >
      <div className={`flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full border-[9px] ${style.ring} ${style.progress}`}>
        <span className={`text-sm font-bold ${style.text}`}>{percentage}%</span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-bold text-[#203955]">{title}</h2>

          <span className={`text-xs font-semibold ${style.filter}`}>{active ? "Aktif" : "Filter"}</span>
        </div>

        <p className="mt-2 text-sm text-[#71829a]">
          <span className="font-bold text-[#294566]">{count.toLocaleString("id-ID")}</span> dari {total.toLocaleString("id-ID")} makanan
        </p>

        <p className="mt-1 text-xs text-[#8a9ab0]">{note}</p>
      </div>
    </button>
  );
}

function GlycemicBadge({ value, level }: { value: number; level: Exclude<GlycemicFilter, "Semua"> }) {
  const classes = level === "Rendah" ? "bg-[#e7f8ef] text-[#20a45b]" : level === "Sedang" ? "bg-[#fff4dc] text-[#d99200]" : "bg-[#ffe8e8] text-[#dc3333]";

  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${classes}`}>
      <span className={`h-2 w-2 rounded-full ${level === "Rendah" ? "bg-green-500" : level === "Sedang" ? "bg-amber-500" : "bg-red-500"}`} />
      {value} {level}
    </span>
  );
}

function FoodNumber({ value, unit }: { value: number; unit: string }) {
  return (
    <td className="px-5 py-4 text-sm">
      <span className="font-semibold text-[#29405e]">{value}</span> <span className="text-xs text-[#8393a9]">{unit}</span>
    </td>
  );
}

function TableHeader({ children }: { children: React.ReactNode }) {
  return <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-[#72829a]">{children}</th>;
}

function PaginationButton({ children, ariaLabel }: { children: React.ReactNode; ariaLabel: string }) {
  return (
    <button type="button" aria-label={ariaLabel} className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#d8e3ef] text-[#59708e] hover:bg-[#edf3fa]">
      {children}
    </button>
  );
}
