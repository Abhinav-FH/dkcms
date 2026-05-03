"use client";

export const dynamic = "force-dynamic";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

// Show landing page for visitors; redirect logged-in users to their dashboard
export default function RootPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      // Not logged in → show landing page
      router.replace("/home");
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
    if (user.role === "admin") {
      router.replace("/admin/dashboard");
    } else {
      router.replace("/caller/dashboard");
    }
  }, [user, loading, router]);

  // Blank while redirecting
  return (
    <div style={{
      minHeight: "100vh", backgroundColor: "#07090c",
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{
        width: "32px", height: "32px", borderRadius: "50%",
        border: "2px solid rgba(74,158,255,0.2)",
        borderTop: "2px solid #4a9eff",
        animation: "spin 0.8s linear infinite",
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
