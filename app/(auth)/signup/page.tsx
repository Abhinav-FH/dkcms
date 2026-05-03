"use client";

export const dynamic = "force-dynamic";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function SignupPage() {
  const { signUp } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "", upi: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) { setError("Passwords do not match."); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setLoading(true);
    try {
      await signUp({ name: form.name, email: form.email, phone: form.phone, upi: form.upi, password: form.password });
    } catch (err: any) {
      setError(err?.code === "auth/email-already-in-use" ? "An account with this email already exists." : err?.message ?? "Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", backgroundColor: "#f9fafb",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "2rem 1rem",
    }}>
      <div style={{ width: "100%", maxWidth: "420px" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: "52px", height: "52px",
            background: "#1d4ed8", borderRadius: "14px", marginBottom: "0.75rem",
            boxShadow: "0 4px 14px rgba(29,78,216,0.25)",
          }}>
            <Image src="/doorknob-logo.png" alt="DoorKnob" width={30} height={30}
              style={{ filter: "brightness(0) invert(1)", objectFit: "contain" }} />
          </div>
          <h1 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#111827", marginBottom: "0.25rem" }}>DoorKnob</h1>
          <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>Create your caller account</p>
        </div>

        <div style={{
          backgroundColor: "#ffffff", border: "1px solid #e5e7eb",
          borderRadius: "16px", padding: "2rem",
          boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 600, color: "#111827", marginBottom: "0.25rem" }}>Create account</h2>
          <p style={{ fontSize: "0.875rem", color: "#6b7280", marginBottom: "1.5rem" }}>
            Your account will be reviewed by an admin before activation.
          </p>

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
            <Input label="Full Name" type="text" placeholder="Rahul Sharma" value={form.name} onChange={set("name")} required />
            <Input label="Email address" type="email" placeholder="rahul@example.com" value={form.email} onChange={set("email")} required />
            <Input label="Phone number" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={set("phone")} required />
            <Input label="UPI ID" type="text" placeholder="rahul@upi" value={form.upi} onChange={set("upi")} hint="For commission payouts" />
            <Input label="Password" type="password" placeholder="Min. 6 characters" value={form.password} onChange={set("password")} required />
            <Input label="Confirm Password" type="password" placeholder="Repeat password" value={form.confirmPassword} onChange={set("confirmPassword")} required />
            <Button type="submit" className="w-full" loading={loading} style={{ marginTop: "0.25rem" }}>
              Create Account
            </Button>
          </form>

          <p style={{ textAlign: "center", fontSize: "0.875rem", color: "#6b7280", marginTop: "1.25rem" }}>
            Already have an account?{" "}
            <Link href="/login" style={{ color: "#2563eb", fontWeight: 500, textDecoration: "none" }}>Sign in</Link>
          </p>
        </div>
        <p style={{ textAlign: "center", fontSize: "0.75rem", color: "#9ca3af", marginTop: "1rem" }}>
          © {new Date().getFullYear()} DoorKnob. All rights reserved.
        </p>
      </div>
    </div>
  );
}
