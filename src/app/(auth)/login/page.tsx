"use client";

import { FormEvent, useEffect, useState } from "react";
import { FiEye, FiEyeOff, FiLock, FiUser } from "react-icons/fi";
import { useRouter, useSearchParams } from "next/navigation";

interface DummyAccount {
  name: string;
  email: string;
  password: string;
  role: "admin" | "tenaga-medis";
}

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const redirectPath = searchParams.get("redirect") || "/dashboard";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

useEffect(() => {
  const checkAuthenticatedUser = async () => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:7000/api/auth/me",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("mealplan-user");
        return;
      }

      localStorage.setItem(
        "mealplan-user",
        JSON.stringify(result.data)
      );

      const role = result.data.role.role_name;

      if (role === "TENAGA_MEDIS") {
        router.replace("/home");
      } else if (role === "ADMIN") {
        router.replace("/dashboard");
      }
    } catch (error) {
      console.error("Check authentication error:", error);
    }
  };

  checkAuthenticatedUser();
}, [router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    if (!username.trim() || !password.trim()) {
      setErrorMessage("Username dan password wajib diisi.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:7000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMessage(result.message || "Login gagal.");
        return;
      }

      localStorage.setItem("accessToken", result.token);

      localStorage.setItem(
        "mealplan-user",
        JSON.stringify(result.data)
      );

      router.replace(redirectPath);
    } catch (error) {
      console.error("Login error:", error);
      setErrorMessage("Tidak dapat terhubung ke server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#eef5ff] px-5 py-10">
      <div className="grid w-full max-w-[1050px] overflow-hidden rounded-[30px] bg-white shadow-xl lg:grid-cols-[1.05fr_0.95fr]">
        {/* Bagian kiri */}
        <section className="hidden min-h-[650px] flex-col justify-between bg-[#a9c8f2] p-12 lg:flex">
          <div>
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">🥗</div>

            <h1 className="mt-8 max-w-[420px] text-[42px] font-bold leading-[1.2] text-[#163f68]">Meal Plan untuk Pasien Diabetes</h1>

            <p className="mt-5 max-w-[430px] text-base leading-7 text-[#315473]">Sistem pengelolaan pasien, tenaga medis, makanan, dan riwayat asesmen untuk membantu penyusunan meal plan yang lebih terarah.</p>
          </div>

          <div className="rounded-2xl bg-white/50 p-5 text-sm leading-6 text-[#315473]">Gunakan akun Admin atau Tenaga Medis yang telah terdaftar untuk mengakses sistem.</div>
        </section>

        {/* Bagian kanan */}
        <section className="flex min-h-[650px] items-center px-7 py-12 sm:px-12">
          <div className="mx-auto w-full max-w-[390px]">
            <div className="lg:hidden">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#dbe9ff] text-2xl">🥗</div>
            </div>

            <h2 className="mt-6 text-[32px] font-bold text-[#172033] lg:mt-0">Selamat Datang</h2>

            <p className="mt-2 text-sm leading-6 text-[#64748b]">Masuk menggunakan akun Admin atau Tenaga Medis yang sudah terdaftar.</p>

            <form onSubmit={handleSubmit} className="mt-9 space-y-5">
              {/* Username */}
              <div>
                <label htmlFor="username" className="mb-2 block text-sm font-semibold text-[#293347]">
                  Username
                </label>

                <div className="relative">
                  <FiUser size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8491a3]" />

                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    placeholder="Masukkan username"
                    autoComplete="username"
                    className="h-12 w-full rounded-lg border border-[#c5cbd3] bg-white pl-11 pr-4 text-sm text-[#263244] outline-none transition placeholder:text-[#a8adb5] focus:border-[#4169b1] focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-semibold text-[#293347]">
                  Password
                </label>

                <div className="relative">
                  <FiLock size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8491a3]" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Masukkan password"
                    autoComplete="current-password"
                    className="h-12 w-full rounded-lg border border-[#c5cbd3] bg-white pl-11 pr-12 text-sm text-[#263244] outline-none transition placeholder:text-[#a8adb5] focus:border-[#4169b1] focus:ring-2 focus:ring-blue-100"
                  />

                  <button type="button" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748b]">
                    {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                  </button>
                </div>
              </div>

              {errorMessage && <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</div>}

              <button
                type="submit"
                disabled={isLoading}
                className="flex h-12 w-full items-center justify-center rounded-lg bg-[#4169b1] text-sm font-semibold text-white transition hover:bg-[#345796] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? "Memproses..." : "Masuk"}
              </button>
            </form>

          </div>
        </section>
      </div>
    </main>
  );
}

interface AccountCardProps {
  title: string;
  email: string;
  password: string;
  onUse: () => void;
}

function AccountCard({ title, email, password, onUse }: AccountCardProps) {
  return (
    <button type="button" onClick={onUse} className="w-full rounded-xl border border-[#cfe0fa] bg-[#f5f9ff] p-4 text-left transition hover:border-[#8ab8ff] hover:bg-[#edf5ff]">
      <p className="text-xs font-bold text-[#31598d]">{title}</p>

      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#64748b]">
        <p>
          Email: <span className="font-semibold">{email}</span>
        </p>

        <p>
          Password: <span className="font-semibold">{password}</span>
        </p>
      </div>

      <p className="mt-2 text-[11px] font-medium text-[#4169b1]">Klik untuk menggunakan akun ini</p>
    </button>
  );
}