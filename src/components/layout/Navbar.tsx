"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiBell, FiCheck, FiChevronDown, FiLogOut, FiUser } from "react-icons/fi";

interface LoggedInUser {
  name: string;
  email: string;
  role: string;
}

interface Notification {
  id: number;
  title: string;
  description: string;
  time: string;
  href: string;
  isRead: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "Pasien baru ditambahkan",
    description: "Data pasien Andi Saputra berhasil ditambahkan ke dalam sistem.",
    time: "5 menit yang lalu",
    href: "/pasien/1",
    isRead: false,
  },
  {
    id: 2,
    title: "Data makanan diperbarui",
    description: "Informasi gizi Nasi Merah berhasil diperbarui.",
    time: "20 menit yang lalu",
    href: "/makanan",
    isRead: false,
  },
  {
    id: 3,
    title: "Tenaga medis baru",
    description: "Dina Amelia telah ditambahkan sebagai tenaga medis.",
    time: "1 jam yang lalu",
    href: "/tenaga-medis",
    isRead: true,
  },
];

const pageConfig = {
  "/dashboard": {
    title: "Dashboard",
    subtitle: "Ringkasan data dan aktivitas sistem Meal Plan Diabetes.",
  },
  "/tenaga-medis": {
    title: "Data Tenaga Medis",
    subtitle: "Kelola seluruh data tenaga medis yang terdaftar.",
  },
  "/tenaga-medis/tambah": {
    title: "Tambah Tenaga Medis",
    subtitle: "Tambahkan tenaga medis baru ke dalam sistem.",
  },
  "/makanan": {
    title: "Data Makanan",
    subtitle: "Kelola data makanan dan kandungan gizinya.",
  },
  "/makanan/tambah": {
    title: "Tambah Data Makanan",
    subtitle: "Tambahkan data makanan baru ke dalam sistem.",
  },
  "/pasien": {
    title: "Data Pasien",
    subtitle: "Kelola seluruh data pasien yang terdaftar.",
  },
  "/pasien/tambah": {
    title: "Tambah Pasien Baru",
    subtitle: "Masukkan informasi pasien baru dengan lengkap.",
  },
  "/profile": {
    title: "Profile Admin",
    subtitle: "Kelola informasi dan keamanan akun administrator.",
  },
  "/support": {
    title: "Support",
    subtitle: "Dapatkan bantuan mengenai penggunaan sistem.",
  },
} as const;

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const profileRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  const [user, setUser] = useState<LoggedInUser>({
    name: "Administrator",
    email: "admin@gmail.com",
    role: "admin",
  });

  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const currentPage = pageConfig[pathname as keyof typeof pageConfig] ?? getDynamicPageConfig(pathname);

  const unreadCount = notifications.filter((notification) => !notification.isRead).length;

  useEffect(() => {
    const storedUser = localStorage.getItem("mealplan-user");

    if (!storedUser) {
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser) as LoggedInUser;

      setUser({
        name: parsedUser.name || "Administrator",
        email: parsedUser.email || "admin@gmail.com",
        role: parsedUser.role || "admin",
      });
    } catch {
      localStorage.removeItem("mealplan-user");
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (profileRef.current && !profileRef.current.contains(target)) {
        setIsProfileOpen(false);
      }

      if (notificationRef.current && !notificationRef.current.contains(target)) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleNotificationClick = (notification: Notification) => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((item) =>
        item.id === notification.id
          ? {
              ...item,
              isRead: true,
            }
          : item,
      ),
    );

    setIsNotificationOpen(false);
    router.push(notification.href);
  };

  const markAllAsRead = () => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) => ({
        ...notification,
        isRead: true,
      })),
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("mealplan-user");
    router.replace("/login");
  };

  const initials = getInitials(user.name);

  return (
    <header className="relative flex min-h-24 items-center justify-between border-b border-gray-200 bg-white px-8 py-4">
      {/* Bagian kiri */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">{currentPage.title}</h1>

        <p className="mt-1 text-sm text-gray-500">{currentPage.subtitle}</p>
      </div>

      {/* Bagian kanan */}
      <div className="flex items-center gap-5">
        {/* Notifikasi */}
        <div ref={notificationRef} className="relative">
          <button
            type="button"
            aria-label="Notifikasi"
            onClick={() => {
              setIsNotificationOpen((current) => !current);
              setIsProfileOpen(false);
            }}
            className="relative rounded-full bg-slate-100 p-3 text-slate-700 transition hover:bg-slate-200"
          >
            <FiBell size={22} />

            {unreadCount > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">{unreadCount}</span>}
          </button>

          {isNotificationOpen && (
            <div className="absolute right-0 top-14 z-50 w-[360px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div>
                  <h2 className="font-bold text-slate-800">Notifikasi</h2>

                  <p className="mt-1 text-xs text-slate-500">{unreadCount > 0 ? `${unreadCount} notifikasi belum dibaca` : "Semua notifikasi sudah dibaca"}</p>
                </div>

                {unreadCount > 0 && (
                  <button type="button" onClick={markAllAsRead} className="flex items-center gap-1 text-xs font-semibold text-[#4169b1] hover:underline">
                    <FiCheck size={14} />
                    Tandai semua
                  </button>
                )}
              </div>

              <div className="max-h-[390px] overflow-y-auto p-2">
                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <button
                      key={notification.id}
                      type="button"
                      onClick={() => handleNotificationClick(notification)}
                      className={`w-full rounded-lg px-4 py-3 text-left transition hover:bg-slate-50 ${notification.isRead ? "bg-white" : "bg-blue-50"}`}
                    >
                      <div className="flex gap-3">
                        <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${notification.isRead ? "bg-slate-300" : "bg-blue-500"}`} />

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-800">{notification.title}</p>

                          <p className="mt-1 text-xs leading-5 text-slate-500">{notification.description}</p>

                          <p className="mt-2 text-[11px] font-medium text-slate-400">{notification.time}</p>
                        </div>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="px-5 py-10 text-center">
                    <FiBell size={28} className="mx-auto text-slate-300" />

                    <p className="mt-3 text-sm text-slate-500">Belum ada notifikasi.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profil */}
        <div ref={profileRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setIsProfileOpen((current) => !current);
              setIsNotificationOpen(false);
            }}
            className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-2 text-left transition hover:bg-slate-50 hover:shadow-sm"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 text-base font-bold text-white">{initials}</div>

            <div className="hidden sm:block">
              <p className="max-w-[160px] truncate font-semibold text-slate-800">{user.name}</p>

              <p className="text-sm capitalize text-gray-500">{formatRole(user.role)}</p>
            </div>

            <FiChevronDown className={`text-slate-500 transition ${isProfileOpen ? "rotate-180" : ""}`} />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 top-[64px] z-50 w-[260px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
              <div className="border-b border-slate-100 px-5 py-4">
                <p className="font-semibold text-slate-800">{user.name}</p>

                <p className="mt-1 truncate text-xs text-slate-500">{user.email}</p>
              </div>

              <div className="p-2">
                <Link href="/profile" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
                  <FiUser size={18} />
                  Profile Saya
                </Link>

                <button type="button" onClick={handleLogout} className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50">
                  <FiLogOut size={18} />
                  Log Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function getDynamicPageConfig(pathname: string) {
  if (pathname.startsWith("/tenaga-medis/") && pathname.endsWith("/edit")) {
    return {
      title: "Edit Tenaga Medis",
      subtitle: "Perbarui informasi tenaga medis yang terdaftar.",
    };
  }

  if (pathname.startsWith("/pasien/") && pathname.endsWith("/edit")) {
    return {
      title: "Edit Data Pasien",
      subtitle: "Perbarui informasi pasien yang terdaftar.",
    };
  }

  if (pathname.startsWith("/pasien/") && pathname !== "/pasien/tambah") {
    return {
      title: "Data Pasien",
      subtitle: "Lihat informasi pasien dan riwayat asesmen kesehatannya.",
    };
  }

  if (pathname.startsWith("/makanan/") && pathname.endsWith("/edit")) {
    return {
      title: "Edit Data Makanan",
      subtitle: "Perbarui informasi makanan dan kandungan gizinya.",
    };
  }

  return {
    title: "Meal Plan Diabetes",
    subtitle: "Sistem pengelolaan meal plan pasien diabetes.",
  };
}

function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) {
    return "A";
  }

  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }

  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function formatRole(role: string) {
  if (role.toLowerCase() === "admin") {
    return "Administrator";
  }

  if (role.toLowerCase() === "tenaga-medis") {
    return "Tenaga Medis";
  }

  return role;
}
