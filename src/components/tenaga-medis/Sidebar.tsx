"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/home",
    icon: (
      <svg width="20" height="20" viewBox="0 0 30 29" fill="none">
        <path
          d="M3 3h10v10H3V3zm14 0h10v10H17V3zm0 14h10v10H17V17zm-14 0h10v10H3V17z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: "Profil Pasien",
    href: "/daftar-pasien",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" fill="currentColor" />
        <path
          d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  
  {
    label: "Rekomendasi Menu Makanan",
    href: "/rekomendasi-menu",
    icon: (
      <svg width="22" height="22" viewBox="0 0 30 31" fill="none">
        <rect
          x="1"
          y="2"
          width="28"
          height="18"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 28h10M1 20h28"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M8 8l3 3 5-6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Support",
    href: "#",
    muted: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle
          cx="10"
          cy="10"
          r="8"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M10 6v5M10 13v1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
  const storedUser = localStorage.getItem("mealplan-user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);
  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("mealplan-user");

    router.replace("/login");
  };

  return (
    <aside className="w-56 shrink-0 relative">
      <div className="fixed top-0 left-0 w-56 h-full bg-[#a6c4f1] rounded-r-[40px] flex flex-col py-8 px-5 z-10">

        {/* Logo + Nama */}
        <div className="flex flex-col items-center gap-2 mb-6">
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center overflow-hidden shadow">
            <img
              src="/images/simbol-rs.png"
              alt="Simbol Puskesmas"
              className="w-full h-full object-cover"
            />
          </div>

          <p
            style={{
              fontWeight: 600,
              fontSize: 14,
              color: "#001c37",
              textAlign: "center",
              lineHeight: 1.3,
            }}
          >
           {user?.tenant?.tenant_name || "Nama Tenant"}
          </p>

          <div className="bg-white border border-[#0747a5] rounded-full px-3 py-0.5 w-full text-center">
            <span
              style={{
                fontWeight: 400,
                fontSize: 10,
                color: "#000",
              }}
            >
              Manajemen Gizi Pasien Diabetes
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1 flex-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href !== "#" &&
              (pathname === item.href ||
                pathname.startsWith(`${item.href}/`));

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (item.href !== "#") {
                    router.push(item.href);
                  }
                }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                  isActive
                    ? "bg-white shadow"
                    : "hover:bg-white/40"
                }`}
              >
                <span
                  className={`shrink-0 w-6 flex items-center justify-center ${
                    isActive ? "text-[#002584]" : "text-white"
                  }`}
                >
                  {item.icon}
                </span>

                <span
                  style={{
                    fontWeight: 500,
                    fontSize: 13,
                    color: item.muted
                      ? "#475569"
                      : isActive
                      ? "#002584"
                      : "#00201d",
                    lineHeight: 1.3,
                  }}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <button
          type="button"
          onClick={handleLogout}
          className="mt-4 flex items-center justify-center gap-2 bg-[#ba2c27] rounded-[24px] py-3 shadow-md hover:bg-[#9e2520] transition-colors"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 27 29.83"
            fill="none"
          >
            <path
              d="M10 5H5a2 2 0 00-2 2v16a2 2 0 002 2h5"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M18 20l5-5-5-5"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M23 15H10"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          <span
            style={{
              fontWeight: 700,
              fontSize: 15,
              color: "white",
            }}
          >
            Log Out
          </span>
        </button>
      </div>
    </aside>
  );
}