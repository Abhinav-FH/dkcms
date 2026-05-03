"use client";

import { ReactNode } from "react";

interface HeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

export function Header({ title, subtitle, actions }: HeaderProps) {
  return (
    <header style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "1rem 1.5rem",
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #f3f4f6",
      position: "sticky", top: 0, zIndex: 10,
    }}>
      <div>
        <h1 style={{ fontSize: "0.9375rem", fontWeight: 600, color: "#111827", lineHeight: 1 }}>{title}</h1>
        {subtitle && <p style={{ fontSize: "0.78rem", color: "#9ca3af", marginTop: "0.2rem" }}>{subtitle}</p>}
      </div>
      {actions && <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>{actions}</div>}
    </header>
  );
}
