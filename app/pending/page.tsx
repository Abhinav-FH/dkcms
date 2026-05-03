"use client";

export const dynamic = "force-dynamic";

import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Clock, RefreshCw, LogOut, Building2 } from "lucide-react";

export default function PendingPage() {
  const { user, signOut, refreshUser } = useAuth();

  return (
    <div style={{
      minHeight: "100vh", backgroundColor: "#f9fafb",
      display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem",
    }}>
      <div style={{ width: "100%", maxWidth: "440px" }}>
        <div style={{
          backgroundColor: "#fff", border: "1px solid #e5e7eb",
          borderRadius: "20px", padding: "2.5rem", textAlign: "center",
          boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        }}>
          <div style={{
            width: "56px", height: "56px", borderRadius: "50%",
            background: "#fef3c7", border: "1px solid #fde68a",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 1.25rem",
          }}>
            <Clock size={24} style={{ color: "#d97706" }} />
          </div>
          <h1 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#111827", marginBottom: "0.75rem" }}>
            Account Pending Approval
          </h1>
          <p style={{ fontSize: "0.9rem", color: "#6b7280", lineHeight: 1.7, marginBottom: "1.5rem" }}>
            Your account was created successfully. The{" "}
            <strong style={{ color: "#2563eb" }}>DoorKnob Team</strong> will review and activate it shortly.
          </p>

          <div style={{
            backgroundColor: "#f9fafb", border: "1px solid #e5e7eb",
            borderRadius: "12px", padding: "1.25rem",
            textAlign: "left", marginBottom: "1.5rem",
          }}>
            <p style={{ fontSize: "0.72rem", fontWeight: 600, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.75rem" }}>
              Account Details
            </p>
            {[["Name", user?.name], ["Email", user?.email], ["Status", "Pending Review"]].map(([label, val]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                <span style={{ fontSize: "0.875rem", color: "#6b7280" }}>{label}</span>
                <span style={{ fontSize: "0.875rem", fontWeight: 500, color: label === "Status" ? "#d97706" : "#111827" }}>{val}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <Button variant="outline" onClick={refreshUser} className="w-full">
              <RefreshCw size={15} /> Check Status
            </Button>
            <Button variant="ghost" onClick={signOut} className="w-full" style={{ color: "#6b7280" }}>
              <LogOut size={15} /> Sign Out
            </Button>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", marginTop: "1.25rem" }}>
          <Building2 size={15} style={{ color: "#2563eb" }} />
          <p style={{ fontSize: "0.875rem", fontWeight: 500, color: "#374151" }}>DoorKnob Sales System</p>
        </div>
      </div>
    </div>
  );
}
