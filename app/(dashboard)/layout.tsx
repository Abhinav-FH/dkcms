"use client";

import { useEffect, ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { LoadingPage } from "@/components/ui/card";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (user.is_banned) {
      router.replace("/login");
      return;
    }

    if (!user.is_approved && user.role === "caller") {
      router.replace("/pending");
      return;
    }

    // Role-based path guard
    if (user.role === "caller" && pathname.startsWith("/admin")) {
      router.replace("/caller/dashboard");
      return;
    }
    if (user.role === "admin" && pathname.startsWith("/caller")) {
      router.replace("/admin/dashboard");
      return;
    }
  }, [user, loading, pathname, router]);

  if (loading) return <LoadingPage />;
  if (!user) return <LoadingPage />;
  if (!user.is_approved && user.role === "caller") return <LoadingPage />;

  return <DashboardLayout>{children}</DashboardLayout>;
}
