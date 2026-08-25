"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiCoffee, FiGrid, FiHelpCircle, FiLogOut, FiUser, FiUsers } from "react-icons/fi";

const menus = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: FiGrid,
  },
  {
    title: "Data Tenaga Medis",
    href: "/tenaga-medis",
    icon: FiUsers,
  },
  {
    title: "Data Makanan",
    href: "/makanan",
    icon: FiCoffee,
  },
  {
    title: "Data Pasien",
    href: "/pasien",
    icon: FiUser,
  },
  {
    title: "Profile",
    href: "/profile",
    icon: FiUser,
  },
  {
    title: "Support",
    href: "/support",
    icon: FiHelpCircle,
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    // Hapus kedua data otentikasi agar sesi bersih
    localStorage.removeItem("accessToken");
    localStorage.removeItem("mealplan-user");
    router.replace("/login");
  };

  const isMenuActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside className="sticky top-0 flex h-screen w-[245px] shrink-0 flex-col rounded-tr-[42px] bg-[#a9c8f2] px-4 py-6">
      {/* Logo */}
      <div className="mb-10 text-center">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-3xl text-white">❤️</div>

        <h1 className="text-xl font-bold text-slate-800">Admin Kesehatan</h1>
        <p className="text-sm text-slate-500">Meal Plan Diabetes</p>
      </div>

      {/* Menu navigasi */}
      <nav className="flex-1 space-y-2 overflow-y-auto">
        {menus.map((menu) => {
          const Icon = menu.icon;
          const active = isMenuActive(menu.href);

          return (
            <Link key={menu.href} href={menu.href} className={`flex items-center gap-3 rounded-md px-4 py-3 text-sm transition ${active ? "bg-white font-semibold text-[#253858] shadow-sm" : "text-[#253858] hover:bg-white/50"}`}>
              <Icon size={22} />
              <span>{menu.title}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <button type="button" onClick={handleLogout} className="mx-auto mt-6 flex w-[150px] items-center justify-center gap-3 rounded-full bg-[#cf2929] py-3 text-sm font-semibold text-white shadow-md transition hover:bg-red-700">
        <FiLogOut size={18} />
        Log Out
      </button>
    </aside>
  );
}
