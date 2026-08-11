// import imgAvatar from "./imports/RekomendasiMenuMakanan/1d83fb33772946dc7a5d9ae07619cd5d603ea19a.png";
// // import svgPaths from "./imports/RekomendasiMenuMakanan/svg-izlzjxsz4z.ts";

// const DAYS = [
//   { date: "10/5/26", day: "1", active: true },
//   { date: "11/5/26", day: "2", active: false },
//   { date: "12/5/26", day: "3", active: false },
//   { date: "13/5/26", day: "4", active: false },
//   { date: "14/5/26", day: "5", active: false },
//   { date: "15/5/26", day: "6", active: false },
//   { date: "16/5/26", day: "7", active: false },
// ];

// const MEALS = [
//   "Sarapan",
//   "Snack Pagi",
//   "Makan Siang",
//   "Snack Sore",
//   "Makan Malam",
// ];

// function NoFoodIcon() {
//   return (
//     <svg fill="none" height="24" viewBox="0 0 24 24" width="24">
//       <path d={svgPaths.pf1eb100} fill="white" />
//     </svg>
//   );
// }

// function SaveIcon() {
//   return (
//     <svg fill="none" height="34" viewBox="0 0 30 34" width="30">
//       <path d={svgPaths.pe9dcc00} fill="white" />
//     </svg>
//   );
// }

// function CircleIcon() {
//   return (
//     <svg fill="none" height="19" viewBox="0 0 20 19" width="20">
//       <path d={svgPaths.pe148400} stroke="white" />
//     </svg>
//   );
// }

// function ArrowLeft() {
//   return (
//     <svg
//       fill="none"
//       height="75"
//       viewBox="0 0 79 75"
//       width="79"
//       className="-scale-x-100"
//     >
//       <path d={svgPaths.p2a0d7080} fill="#EDF0FF" />
//       <path d={svgPaths.p37d60f80} stroke="#638ECD" />
//     </svg>
//   );
// }

// function ArrowRight() {
//   return (
//     <svg fill="none" height="73" viewBox="0 0 78 73" width="78">
//       <path d={svgPaths.p2c836c00} fill="#EDF0FF" />
//       <path d={svgPaths.p1bb9e800} stroke="#638ECD" />
//     </svg>
//   );
// }

// function MealCard({ title }: { title: string }) {
//   return (
//     <div className="bg-[#eaf1ff] border-2 border-[#aaa8a8] rounded-[25px] p-6 flex flex-col gap-4">
//       <div className="flex items-start justify-between gap-4">
//         <h2 className="font-['Poppins'] font-bold text-[28px] sm:text-[35px] text-black leading-none whitespace-nowrap">
//           {title}
//         </h2>
//         <label className="flex items-center gap-2 cursor-pointer mt-1 shrink-0">
//           <div className="w-[30px] h-[25px] bg-white border border-black rounded-[9px]" />
//           <span className="font-['Poppins'] font-medium text-[15px] text-black leading-tight w-[168px]">
//             Sesuai dengan Meal Plan
//           </span>
//         </label>
//       </div>

//       <div className="bg-white rounded-[10px] h-[120px] w-full" />

//       <div className="flex items-center gap-3 flex-wrap">
//         <button className="flex items-center gap-2 bg-[#d97e15] rounded-[15px] shadow-[0px_4px_4px_rgba(0,0,0,0.25)] px-4 py-1.5">
//           <div className="relative w-5 h-5 flex items-center justify-center">
//             <CircleIcon />
//             <span className="absolute font-['Poppins'] font-medium text-[13px] text-white leading-none top-[3px] left-[7px]">
//               ?
//             </span>
//           </div>
//           <span className="font-['Poppins'] font-medium text-[15px] text-white whitespace-nowrap">
//             Pasien Lupa
//           </span>
//         </button>

//         <button className="flex items-center gap-2 bg-[#c33328] rounded-[15px] shadow-[0px_4px_4px_rgba(0,0,0,0.25)] px-4 py-1.5">
//           <NoFoodIcon />
//           <span className="font-['Poppins'] font-medium text-[15px] text-white whitespace-nowrap">
//             Tidak Makan
//           </span>
//         </button>
//       </div>
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <div className="min-h-screen bg-[#f9f9ff] font-['Poppins']">
//       {/* Top bar */}
//       <div className="flex items-center justify-between px-8 pt-8 pb-0">
//         <div />
//         <div className="flex items-center gap-4">
//           <div className="text-center">
//             <p className="font-['Poppins'] font-medium text-[20px] text-black leading-tight">
//               Annisa Wijaya
//             </p>
//             <p className="font-['Poppins'] font-normal text-[10px] text-black">
//               Perawat Puskesmas Halimun
//             </p>
//           </div>
//           <img
//             src={imgAvatar}
//             alt="Annisa Wijaya"
//             className="w-[70px] h-[70px] rounded-full object-cover"
//           />
//         </div>
//       </div>

//       <div className="px-8 py-6 max-w-[1600px] mx-auto">
//         {/* Page header */}
//         <div className="mb-6">
//           <h1 className="font-['Poppins'] font-semibold italic text-[40px] sm:text-[50px] text-[#001c37] leading-tight">
//             Riwayat Konsumsi - Andi Saputra
//           </h1>
//           <p className="font-['Poppins'] italic text-[18px] text-black mt-1">
//             Catat konsumsi makanan pasien dengan cara manual atau unggah file
//             untuk input lebih cepat.
//           </p>
//         </div>

//         {/* Week navigator */}
//         <div className="flex flex-col items-center gap-3 mb-10">
//           <p className="font-['Poppins'] font-semibold text-[20px] text-black">
//             Minggu ke-1 dari 3
//           </p>
//           <div className="flex items-center gap-2">
//             {/* Left arrow */}
//             <button className="rotate-90 -scale-y-100 opacity-80 hover:opacity-100 transition-opacity">
//               <ArrowLeft />
//             </button>

//             {/* Day strip */}
//             <div className="bg-[#edf0ff] border-[3px] border-[rgba(0,28,55,0.31)] rounded-[10px] flex items-center px-2 py-2 gap-1">
//               {DAYS.map((d) => (
//                 <div
//                   key={d.day}
//                   className={`flex flex-col items-center px-4 py-2 rounded-[8px] min-w-[64px] transition-colors ${
//                     d.active
//                       ? "bg-[#f1ff87] shadow-[0px_4px_4px_rgba(0,0,0,0.25)]"
//                       : ""
//                   }`}
//                 >
//                   <span className="font-['Poppins'] font-normal text-[15px] text-[#001c37] whitespace-nowrap">
//                     {d.date}
//                   </span>
//                   <span className="font-['Poppins'] font-bold text-[35px] text-[#001c37] leading-none">
//                     {d.day}
//                   </span>
//                 </div>
//               ))}
//             </div>

//             {/* Right arrow */}
//             <button className="rotate-90 opacity-80 hover:opacity-100 transition-opacity">
//               <ArrowRight />
//             </button>
//           </div>
//         </div>

//         {/* Meal cards grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
//           {MEALS.map((meal) => (
//             <MealCard key={meal} title={meal} />
//           ))}
//         </div>

//         {/* Save button */}
//         <div className="flex justify-end pb-8">
//           <button className="flex items-center gap-4 bg-[#87929c] rounded-[10px] shadow-[0px_4px_4px_rgba(0,0,0,0.25)] px-8 py-4 hover:bg-[#6e7d88] transition-colors">
//             <SaveIcon />
//             <span className="font-['Poppins'] font-bold text-[20px] text-white whitespace-nowrap">
//               Simpan Riwayat Makan
//             </span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
