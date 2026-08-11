"use client";

import { FormEvent, useEffect, useState } from "react";
import { FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import { useRouter, useSearchParams } from "next/navigation";

interface DummyAccount {
  name: string;
  email: string;
  password: string;
  role: "admin" | "tenaga-medis";
}

const dummyAccounts: DummyAccount[] = [
  {
    name: "Admin A",
    email: "admin@gmail.com",
    password: "admin123",
    role: "admin",
  },
  {
    name: "Dina Amelia",
    email: "medis@gmail.com",
    password: "medis123",
    role: "tenaga-medis",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const redirectPath = searchParams.get("redirect") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("mealplan-user");

    if (storedUser) {
      router.replace("/dashboard");
    }
  }, [router]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    if (!email.trim() || !password.trim()) {
      setErrorMessage("Email dan password wajib diisi.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const account = dummyAccounts.find((item) => item.email.toLowerCase() === email.toLowerCase().trim() && item.password === password);

      if (!account) {
        setErrorMessage("Email atau password tidak sesuai.");
        setIsLoading(false);
        return;
      }

      localStorage.setItem(
        "mealplan-user",
        JSON.stringify({
          name: account.name,
          email: account.email,
          role: account.role,
        }),
      );

      router.replace(redirectPath);
    }, 600);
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
              {/* Email */}
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#293347]">
                  Email
                </label>

                <div className="relative">
                  <FiMail size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8491a3]" />

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Masukkan alamat email"
                    autoComplete="email"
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

            {/* Akun percobaan */}
            <div className="mt-7 space-y-3">
              <AccountCard
                title="Akun Admin"
                email="admin@gmail.com"
                password="admin123"
                onUse={() => {
                  setEmail("admin@gmail.com");
                  setPassword("admin123");
                }}
              />

              <AccountCard
                title="Akun Tenaga Medis"
                email="medis@gmail.com"
                password="medis123"
                onUse={() => {
                  setEmail("medis@gmail.com");
                  setPassword("medis123");
                }}
              />
            </div>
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
