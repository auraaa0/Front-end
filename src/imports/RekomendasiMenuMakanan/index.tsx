import svgPaths from "./svg-0zrh9yo5ky";
import imgEllipse8 from "./1d83fb33772946dc7a5d9ae07619cd5d603ea19a.png";
import imgImage16 from "./97cc94cbfb0d8ac9ce1af40281f20caad5bd1f61.png";
type GenderProps = {
  className?: string;
  property1?: "perempuan";
};

function Gender({ className, property1 = "perempuan" }: GenderProps) {
  return (
    <div className={className || "h-[34px] relative w-[138px]"}>
      <div className="absolute bg-[#c03c75] h-[34px] left-0 rounded-[15px] top-0 w-[138px]" />
      <p className="[word-break:break-word] absolute font-['Poppins:Medium',sans-serif] leading-[normal] left-[11px] not-italic text-[20px] text-white top-[3px] whitespace-nowrap">Perempuan</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="[word-break:break-word] absolute h-[58px] leading-[normal] left-0 not-italic text-black text-center top-[12px] w-[156px]">
      <p className="-translate-x-1/2 absolute font-['Poppins:Medium',sans-serif] h-[23px] left-[78px] text-[20px] top-0 w-[156px]">{` Annisa Wijaya`}</p>
      <p className="-translate-x-1/2 absolute font-['Poppins:Regular',sans-serif] h-[23px] left-[81px] text-[10px] top-[35px] w-[150px]">Perawat Puskesmas Halimun</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute h-[70px] left-[1424px] top-[41px] w-[242px]">
      <div className="absolute left-[172px] size-[70px] top-0">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="70" src={imgEllipse8} width="70" />
      </div>
      <Frame />
    </div>
  );
}

function Frame2() {
  return (
    <div className="[word-break:break-word] absolute h-[112px] leading-[normal] left-[168px] top-[139px] w-[984px]">
      <p className="-translate-x-1/2 absolute font-['Poppins:SemiBold_Italic',sans-serif] italic left-[490.5px] text-[#001c37] text-[50px] text-center top-0 whitespace-pre">{`Asesmen Kondisi  - Pasien Andi Saputra`}</p>
      <p className="absolute font-['Poppins:Regular',sans-serif] left-[-22px] not-italic text-[18px] text-black top-[92px] w-[890px]">Tinjau identitas, catat profil kesehatan dan hasil laboratorium pasien sebagai dasar rekomendasi makanan.</p>
    </div>
  );
}

function LetsIconsBack() {
  return (
    <div className="absolute left-[5px] size-[32px] top-0" data-name="lets-icons:back">
      <svg className="absolute block inset-0 size-full" fill="none" height="32" preserveAspectRatio="none" viewBox="0 0 32 32" width="32">
        <g id="lets-icons:back">
          <path d={svgPaths.p3c439800} fill="black" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame27() {
  return (
    <div className="absolute h-[34px] left-[58px] top-[78px] w-[111px]">
      <div className="absolute h-[34px] left-0 top-0 w-[41px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="34" preserveAspectRatio="none" viewBox="0 0 41 34" width="41">
          <ellipse cx="20.5" cy="17" fill="white" id="Ellipse 20" rx="20.5" ry="17" />
        </svg>
      </div>
      <LetsIconsBack />
      <p className="[word-break:break-word] absolute font-['Poppins:Medium',sans-serif] leading-[normal] left-[52px] not-italic text-[18px] text-black top-[3px] whitespace-nowrap">Keluar</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute h-[81px] left-[23px] top-[38px] w-[90px]">
      <div className="absolute h-[81px] left-0 top-0 w-[90px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="81" preserveAspectRatio="none" viewBox="0 0 90 81" width="90">
          <path d={svgPaths.p389553c0} fill="#D3DAFA" id="Ellipse 11" stroke="#001453" strokeWidth="5" />
        </svg>
      </div>
      <p className="[word-break:break-word] absolute font-['Poppins:Medium',sans-serif] leading-[normal] left-[39px] not-italic text-[35px] text-black top-[16px] w-[12px]">1</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute h-[81px] left-[439px] top-[38px] w-[90px]">
      <div className="absolute h-[81px] left-0 top-0 w-[90px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="81" preserveAspectRatio="none" viewBox="0 0 90 81" width="90">
          <ellipse cx="45" cy="40.5" fill="#D3DAFA" id="Ellipse 11" rx="45" ry="40.5" />
        </svg>
      </div>
      <p className="[word-break:break-word] absolute font-['Poppins:Medium',sans-serif] leading-[normal] left-[35px] not-italic text-[35px] text-black top-[16px] w-[20px]">2</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute h-[81px] left-[855px] top-[38px] w-[90px]">
      <div className="absolute h-[81px] left-0 top-0 w-[90px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="81" preserveAspectRatio="none" viewBox="0 0 90 81" width="90">
          <ellipse cx="45" cy="40.5" fill="#D3DAFA" id="Ellipse 11" rx="45" ry="40.5" />
        </svg>
      </div>
      <p className="[word-break:break-word] absolute font-['Poppins:Medium',sans-serif] leading-[normal] left-[35px] not-italic text-[35px] text-black top-[16px] w-[20px]">3</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute h-[81px] left-[1271px] top-[38px] w-[90px]">
      <div className="absolute h-[81px] left-0 top-0 w-[90px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="81" preserveAspectRatio="none" viewBox="0 0 90 81" width="90">
          <ellipse cx="45" cy="40.5" fill="#D3DAFA" id="Ellipse 11" rx="45" ry="40.5" />
        </svg>
      </div>
      <p className="[word-break:break-word] absolute font-['Poppins:Medium',sans-serif] leading-[normal] left-[32px] not-italic text-[35px] text-black top-[16px] w-[20px]">4</p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute h-[161px] left-[197px] top-[329px] w-[1372px]">
      <Frame3 />
      <Frame4 />
      <Frame5 />
      <Frame6 />
      <div className="absolute h-0 left-[123px] top-[81px] w-[305px]">
        <div className="absolute inset-[-3px_0_0_0]">
          <svg className="block size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 305 3" width="305">
            <line id="Line 5" stroke="#001453" strokeLinecap="round" strokeWidth="3" x1="1.5" x2="303.5" y1="1.5" y2="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[540px] top-[82px] w-[305px]">
        <div className="absolute inset-[-3px_0_0_0]">
          <svg className="block size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 305 3" width="305">
            <line id="Line 5" stroke="#001453" strokeLinecap="round" strokeWidth="3" x1="1.5" x2="303.5" y1="1.5" y2="1.5" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[955px] top-[82px] w-[305px]">
        <div className="absolute inset-[-3px_0_0_0]">
          <svg className="block size-full" fill="none" height="3" preserveAspectRatio="none" viewBox="0 0 305 3" width="305">
            <line id="Line 5" stroke="#001453" strokeLinecap="round" strokeWidth="3" x1="1.5" x2="303.5" y1="1.5" y2="1.5" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Poppins:Medium',sans-serif] leading-[normal] left-[858px] not-italic text-[20px] text-black top-[131px] w-[102px]">Hasil Lab</p>
      <p className="[word-break:break-word] absolute font-['Poppins:Medium',sans-serif] leading-[normal] left-[1270px] not-italic text-[20px] text-black top-0 w-[102px]">Meal Plan</p>
      <p className="[word-break:break-word] absolute font-['Poppins:Medium',sans-serif] leading-[normal] left-[410px] not-italic text-[20px] text-black top-0 w-[173px]">Profil Kesehatan</p>
      <p className="[word-break:break-word] absolute font-['Poppins:Medium',sans-serif] leading-[normal] left-0 not-italic text-[20px] text-black top-[131px] whitespace-nowrap">Identitas Pasien</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute h-[152px] left-[55px] top-[44px] w-[156px]">
      <div className="absolute h-[152px] left-0 top-0 w-[156px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="152" preserveAspectRatio="none" viewBox="0 0 156 152" width="156">
          <ellipse cx="78" cy="76" fill="#FEDBFD" id="Ellipse 19" rx="78" ry="76" />
        </svg>
      </div>
      <p className="[word-break:break-word] absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[66px] not-italic text-[#d81da3] text-[35px] top-[51px] whitespace-nowrap">G</p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="absolute h-[73px] left-0 top-0 w-[408px]">
      <div className="absolute bg-[#fedbfd] h-[73px] left-0 rounded-[10px] top-0 w-[408px]" />
      <p className="[word-break:break-word] absolute font-['Poppins:Bold',sans-serif] h-[73px] leading-[normal] left-[21px] not-italic text-[#d81da3] text-[50px] top-0 w-[341px]">Glory</p>
    </div>
  );
}

function Frame23() {
  return (
    <div className="absolute content-stretch flex gap-[17px] items-end left-0 top-[94px]">
      <div className="relative shrink-0 size-[35px]" data-name="image 16">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage16} />
      </div>
      <p className="[word-break:break-word] font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black whitespace-nowrap">Hubungi Pasien</p>
    </div>
  );
}

function Frame24() {
  return (
    <div className="absolute h-[129px] left-[288px] top-[63px] w-[408px]">
      <Frame21 />
      <Frame23 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="h-[59px] relative shrink-0 w-full">
      <div className="absolute bg-white border-3 border-[#d9d9d9] border-solid h-[59px] left-0 rounded-[10px] top-0 w-[485px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[84.5px] not-italic text-[#0d0000] text-[18px] text-center top-[30.5px] w-[125px]">
        <p className="leading-[normal]">10/11/1997</p>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <p className="[word-break:break-word] col-1 font-['Poppins:Medium',sans-serif] leading-[normal] ml-0 mt-0 not-italic relative row-1 text-[20px] text-black whitespace-nowrap">Usia (tahun)</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="h-[59px] relative shrink-0 w-full">
      <div className="absolute bg-[#dae9ff] border-3 border-[#bed8ff] border-solid h-[59px] left-0 rounded-[10px] top-0 w-[433px]" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[30px] not-italic text-[18px] text-black top-[28.5px] w-[112px]">
        <p className="leading-[normal]">28</p>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[16px] top-[11px] w-[433px]">
      <Group />
      <Frame11 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="h-[127px] relative shrink-0 w-[485px]">
      <div className="absolute bg-[#e3eeff] border-3 border-[#cee2ff] border-solid h-[127px] left-0 rounded-[10px] top-0 w-[485px]" />
      <Frame12 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[55px] right-[1020px] top-[253px]">
      <p className="[word-break:break-word] font-['Poppins:Medium',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[20px] text-black w-[min-content]">{`Tanggal lahir `}</p>
      <Frame9 />
      <Frame13 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="h-[105px] relative shrink-0 w-full">
      <div className="absolute bg-white border-3 border-[#d9d9d9] border-solid h-[105px] left-0 rounded-[10px] top-0 w-[485px]" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[22px] not-italic text-[#100202] text-[18px] top-[40.5px] w-[320px]">
        <p className="leading-[normal]">udang, telur ayam, brokoli</p>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="h-[101px] relative shrink-0 w-full">
      <div className="absolute bg-white border-3 border-[#d9d9d9] border-solid h-[101px] left-0 rounded-[10px] top-0 w-[485px]" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[14px] not-italic text-[18px] text-black top-[50.5px] w-[454px]">
        <p className="leading-[normal]">Jalan Minangkabau Barat No.50, RT.1/RW.1, Pasar Manggis, Kecamatan Setiabudi, Kota Jakarta Selatan, DKI Jakarta 12970.</p>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[485px]">
      <p className="[word-break:break-word] font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[20px] text-black w-full">
        <span className="font-['Poppins:Medium',sans-serif] leading-[normal]">{`Alamat `}</span>
        <span className="font-['Poppins:Medium',sans-serif] leading-[normal] text-[#ec4949]">*</span>
      </p>
      <Frame15 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[622px] right-[453px] top-[253px]">
      <p className="[word-break:break-word] font-['Poppins:Regular',sans-serif] leading-[0] min-w-full not-italic relative shrink-0 text-[20px] text-black w-[min-content]">
        <span className="font-['Poppins:Medium',sans-serif] leading-[normal]">{`Alergi / pantangan `}</span>
        <span className="font-['Poppins:Medium',sans-serif] leading-[normal] text-[#ec4949]">*</span>
      </p>
      <Frame17 />
      <Frame16 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="h-[60px] relative shrink-0 w-[342px]">
      <div className="absolute bg-white border-3 border-[#d9d9d9] border-solid h-[60px] left-0 rounded-[10px] top-0 w-[302px]" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[22px] not-italic text-[#1c0707] text-[18px] top-[26.5px] w-[210px]">
        <p className="leading-[normal]">Pegawai Kantoran</p>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[1176px] right-[82px] top-[245px]">
      <p className="[word-break:break-word] font-['Poppins:Medium',sans-serif] leading-[0] min-w-full not-italic relative shrink-0 text-[20px] text-black w-[min-content]">
        <span className="leading-[normal]">{`Profesi `}</span>
        <span className="leading-[normal] text-[#f22]">*</span>
      </p>
      <Frame20 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute h-[59px] left-0 right-[177px] top-[42px]">
      <div className="absolute bg-white border-3 border-[#d9d9d9] border-solid h-[59px] left-0 rounded-[10px] top-0 w-[303px]" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[22px] not-italic text-[#080000] text-[18px] top-[30.5px] w-[125px]">
        <p className="leading-[normal]">081235134232</p>
      </div>
    </div>
  );
}

function Frame22() {
  return (
    <div className="absolute h-[101px] left-[1176px] top-[371px] w-[302px]">
      <p className="[word-break:break-word] absolute font-['Poppins:Regular',sans-serif] leading-[0] left-0 not-italic right-[137px] text-[20px] text-black top-0">
        <span className="font-['Poppins:Medium',sans-serif] leading-[normal]">{`WhatsApp `}</span>
        <span className="font-['Poppins:Medium',sans-serif] leading-[normal] text-[#ec4949]">*</span>
      </p>
      <Frame14 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="absolute h-[34px] left-[727px] top-[102px] w-[138px]">
      <Gender className="absolute h-[34px] left-0 top-0 w-[138px]" />
    </div>
  );
}

function Frame26() {
  return (
    <div className="absolute h-[617px] left-[138px] top-[584px] w-[1504px]">
      <div className="absolute bg-white border border-[#c2dbff] border-solid h-[617px] left-[-6px] rounded-[25px] top-0 w-[1518px]" />
      <Frame8 />
      <Frame24 />
      <Frame10 />
      <Frame19 />
      <Frame18 />
      <Frame22 />
      <Frame25 />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[1453px] top-[1348px]">
      <div className="absolute bg-[#e7f1ff] border-3 border-[#c6dcff] border-solid h-[43px] left-[1453px] rounded-[10px] top-[1348px] w-[172px]" />
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Poppins:Medium',sans-serif] h-[19px] justify-center leading-[0] left-[1539px] not-italic text-[#4f7aba] text-[18px] text-center top-[1369.5px] w-[128px]">
        <p className="leading-[normal]">NEXT</p>
      </div>
    </div>
  );
}

export default function RekomendasiMenuMakanan() {
  return (
    <div className="bg-[#f9f9ff] relative size-full" data-name="Rekomendasi Menu Makanan">
      <Frame1 />
      <Frame2 />
      <Frame27 />
      <Frame7 />
      <Frame26 />
      <Group1 />
    </div>
  );
}