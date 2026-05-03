"use client";

import { ReactNode, useState } from "react";
import { Sidebar } from "./sidebar";

export function DashboardLayout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    /* Explicit white/light background — never dark */
    <div style={{
      display: "flex",
      height: "100vh",
      overflow: "hidden",
      backgroundColor: "#f9fafb",
    }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          style={{
            position: "fixed", inset: 0, zIndex: 20,
            backgroundColor: "rgba(0,0,0,0.4)",
          }}
          className="lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div style={{
        flexShrink: 0,
        backgroundColor: "#ffffff",
      }}>
        <Sidebar />
      </div>

      {/* Main */}
      <div style={{
        flex: 1, overflow: "auto",
        backgroundColor: "#f9fafb",
      }}>
        {children}
      </div>
    </div>
  );
}
