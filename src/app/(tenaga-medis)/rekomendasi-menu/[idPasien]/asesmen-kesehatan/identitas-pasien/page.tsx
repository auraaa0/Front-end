"use client";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import imgAvatar from "@/imports/RekomendasiMenuMakanan/1d83fb33772946dc7a5d9ae07619cd5d603ea19a.png";
import imgWhatsApp from "@/imports/RekomendasiMenuMakanan/97cc94cbfb0d8ac9ce1af40281f20caad5bd1f61.png";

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
      {/* Labels row — above steps 2 and 4 */}
      <div className="flex items-end mb-2 px-0">
        {/* space for step 1 */}
        <div className="w-[68px] shrink-0" />
        {/* connector */}
        <div className="flex-1" />
        {/* label above step 2 */}
        <p className="text-[15px] font-medium font-['Poppins',sans-serif] text-black text-center w-[68px] shrink-0">
          Profil<br />Kesehatan
        </p>
        {/* connector */}
        <div className="flex-1" />
        {/* space for step 3 */}
        <div className="w-[68px] shrink-0" />
        {/* connector */}
        <div className="flex-1" />
        {/* label above step 4 */}
        <p className="text-[15px] font-medium font-['Poppins',sans-serif] text-black text-center w-[68px] shrink-0">
          Meal<br />Plan
        </p>
      </div>

      {/* Circles + connectors row */}
      <div className="flex items-center">
        <StepCircle number={1} active />
        <StepConnector />
        <StepCircle number={2} />
        <StepConnector />
        <StepCircle number={3} />
        <StepConnector />
        <StepCircle number={4} />
      </div>

      {/* Labels row — below steps 1 and 3 */}
      <div className="flex items-start mt-2">
        {/* label below step 1 */}
        <p className="text-[15px] font-medium font-['Poppins',sans-serif] text-black text-center w-[68px] shrink-0">
          Identitas<br />Pasien
        </p>
        {/* connector */}
        <div className="flex-1" />
        {/* space for step 2 */}
        <div className="w-[68px] shrink-0" />
        {/* connector */}
        <div className="flex-1" />
        {/* label below step 3 */}
        <p className="text-[15px] font-medium font-['Poppins',sans-serif] text-black text-center w-[68px] shrink-0">
          Hasil<br />Lab
        </p>
        {/* connector */}
        <div className="flex-1" />
        {/* space for step 4 */}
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
      {value}
    </div>
  );
}

function ReadonlyTextarea({ value }: { value: string }) {
  return (
    <div className="bg-white border-2 border-[#d9d9d9] rounded-[10px] px-4 py-3 text-[15px] font-medium font-['Poppins',sans-serif] text-black min-h-[80px]">
      {value}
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
        {value}
      </div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function App() {
  const router = useRouter();
  const params = useParams();
  const idPasien = params.idPasien as string;
  console.log("idPasien =", idPasien);

  return (
    <div
      className="min-h-screen bg-[#f9f9ff] font-['Poppins',sans-serif]"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-8">

        {/* ── Header ── */}
        <header className="flex items-center justify-between mb-8">
          {/* Back button */}
          <button className="flex items-center gap-2 group">
            <div className="bg-white rounded-full w-10 h-8 flex items-center justify-center shadow-sm">
              <ArrowLeft size={18} className="text-black" />
            </div>
            <span className="text-[16px] font-medium text-black">Keluar</span>
          </button>

          {/* Nurse info */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-[15px] font-medium text-black leading-tight">Annisa Wijaya</p>
              <p className="text-[11px] font-normal text-gray-500 leading-tight mt-0.5">
                Perawat Puskesmas Halimun
              </p>
            </div>
            <div className="w-[56px] h-[56px] rounded-full overflow-hidden bg-gray-200 shrink-0">
              <img
                src={imgAvatar}
                alt="Annisa Wijaya"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* ── Title ── */}
        <div className="mb-10">
          <h1 className="text-[36px] lg:text-[42px] font-semibold italic text-[#001c37] leading-tight mb-3">
            Asesmen Kondisi &nbsp;- Pasien Andi Saputra
          </h1>
          <p className="text-[15px] font-normal text-black max-w-[700px] leading-relaxed">
            Tinjau identitas, catat profil kesehatan dan hasil laboratorium pasien sebagai dasar rekomendasi makanan.
          </p>
        </div>

        {/* ── Step indicator ── */}
        <StepIndicator />

        {/* ── Patient card ── */}
        <div className="bg-white border border-[#c2dbff] rounded-[20px] p-6 lg:p-8 mb-10">

          {/* Patient header row */}
          <div className="flex flex-wrap items-start gap-6 mb-8">
            {/* Avatar circle */}
            <div className="w-[100px] h-[100px] rounded-full bg-[#fedbfd] flex items-center justify-center shrink-0">
              <span className="text-[42px] font-bold text-[#d81da3]">G</span>
            </div>

            {/* Name + badge + contact */}
            <div className="flex flex-col gap-3">
              {/* Name + gender badge */}
              <div className="flex items-center gap-3 flex-wrap">
                <div className="bg-[#fedbfd] rounded-[10px] px-4 py-1.5">
                  <span className="text-[36px] font-bold text-[#d81da3] leading-none">Glory</span>
                </div>
                <div className="bg-[#c03c75] rounded-[15px] px-4 py-1">
                  <span className="text-[16px] font-medium text-white">Perempuan</span>
                </div>
              </div>

              {/* WhatsApp contact */}
              <button className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <img
                  src={imgWhatsApp}
                  alt="WhatsApp"
                  className="w-[28px] h-[28px] object-contain"
                />
                <span className="text-[16px] font-medium text-black">Hubungi Pasien</span>
              </button>
            </div>
          </div>

          {/* Form fields — 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">

            {/* Col 1: Tanggal lahir + Usia */}
            <div className="flex flex-col gap-4">
              <div>
                <FieldLabel>Tanggal lahir</FieldLabel>
                <ReadonlyInput value="10/11/1997" />
              </div>
              <AgeField value="28" />
            </div>

            {/* Col 2: Alergi + Alamat */}
            <div className="flex flex-col gap-4">
              <div>
                <FieldLabel required>Alergi / pantangan</FieldLabel>
                <ReadonlyTextarea value="udang, telur ayam, brokoli" />
              </div>
              <div>
                <FieldLabel required>Alamat</FieldLabel>
                <ReadonlyTextarea value="Jalan Minangkabau Barat No.50, RT.1/RW.1, Pasar Manggis, Kecamatan Setiabudi, Kota Jakarta Selatan, DKI Jakarta 12970." />
              </div>
            </div>

            {/* Col 3: Profesi + WhatsApp */}
            <div className="flex flex-col gap-4">
              <div>
                <FieldLabel required>Profesi</FieldLabel>
                <ReadonlyInput value="Pegawai Kantoran" />
              </div>
              <div>
                <FieldLabel required>WhatsApp</FieldLabel>
                <ReadonlyInput value="081235134232" />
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
          className="bg-[#e7f1ff] border-2 border-[#c6dcff] rounded-[10px] px-8 py-2.5 text-[16px] font-medium text-[#4f7aba] hover:bg-[#d6e7ff] transition-colors">
            NEXT
          </button>
        </div>

      </div>
    </div>
  );
}
