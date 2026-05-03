"use client";

export const dynamic = "force-dynamic";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { signIn, user, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (loading || !user) return;
    if (user.is_banned) return;
    if (!user.is_approved && user.role === "caller") { router.replace("/pending"); return; }
    router.replace(user.role === "admin" ? "/admin/dashboard" : "/caller/dashboard");
  }, [user, loading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await signIn(email, password);
    } catch (err: any) {
      setError(
        err?.code === "auth/invalid-credential"
          ? "Invalid email or password."
          : err?.message ?? "Login failed. Try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f9fafb",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "1rem",
    }}>
      <div style={{ width: "100%", maxWidth: "400px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: "52px", height: "52px",
            background: "#1d4ed8", borderRadius: "14px",
            marginBottom: "0.75rem",
            boxShadow: "0 4px 14px rgba(29,78,216,0.25)",
          }}>
            <Image src="/doorknob-logo.png" alt="DoorKnob" width={30} height={30}
              style={{ filter: "brightness(0) invert(1)", objectFit: "contain" }} />
          </div>
          <h1 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#111827", marginBottom: "0.25rem" }}>DoorKnob</h1>
          <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>Sales Caller Management</p>
        </div>

        {/* Card */}
        <div style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: "16px", padding: "2rem",
          boxShadow: "0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.04)",
        }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 600, color: "#111827", marginBottom: "0.25rem" }}>Sign in</h2>
          <p style={{ fontSize: "0.875rem", color: "#6b7280", marginBottom: "1.5rem" }}>Enter your credentials to continue.</p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {error && (
              <div style={{
                display: "flex", alignItems: "center", gap: "0.5rem",
                background: "#fef2f2", border: "1px solid #fecaca",
                borderRadius: "10px", padding: "0.75rem 1rem",
                fontSize: "0.875rem", color: "#dc2626",
              }}>
                <AlertCircle size={16} style={{ flexShrink: 0 }} />
                {error}
              </div>
            )}
            <Input label="Email address" type="email" placeholder="you@example.com"
              value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
            <Input label="Password" type="password" placeholder="••••••••"
              value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
            <Button type="submit" className="w-full" loading={submitting} style={{ marginTop: "0.25rem" }}>
              Sign In
            </Button>
          </form>

          <p style={{ textAlign: "center", fontSize: "0.875rem", color: "#6b7280", marginTop: "1.25rem" }}>
            Don&apos;t have an account?{" "}
            <Link href="/signup" style={{ color: "#2563eb", fontWeight: 500, textDecoration: "none" }}>
              Sign up
            </Link>
          </p>
        </div>
        <p style={{ textAlign: "center", fontSize: "0.75rem", color: "#9ca3af", marginTop: "1rem" }}>
          © {new Date().getFullYear()} DoorKnob. All rights reserved.
        </p>
      </div>
    </div>
  );
}
