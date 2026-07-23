"use client";

import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";

interface AuthGuardProps {
  children: ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [isChecking, setIsChecking] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("mealplan-user");

    if (!storedUser) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);

      return;
    }

    try {
      const user = JSON.parse(storedUser);

      if (!user?.email || !user?.role) {
        localStorage.removeItem("mealplan-user");
        router.replace("/login");
        return;
      }

      setIsAuthenticated(true);
    } catch {
      localStorage.removeItem("mealplan-user");
      router.replace("/login");
    } finally {
      setIsChecking(false);
    }
  }, [pathname, router]);

  if (isChecking || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#eef5ff]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#c7d8ef] border-t-[#4169b1]" />

          <p className="mt-4 text-sm font-medium text-[#64748b]">Memeriksa akun...</p>
        </div>
      </div>
    );
  }

  return children;
}
