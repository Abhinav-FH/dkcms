"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Image from "next/image";
import {
  LayoutDashboard, Users, UserCheck,
  FolderKanban, Receipt, LogOut, ChevronRight,
} from "lucide-react";
import { TIER_COLORS, TIER_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface NavItem { label: string; href: string; icon: React.ReactNode }

const CALLER_NAV: NavItem[] = [
  { label: "Dashboard", href: "/caller/dashboard", icon: <LayoutDashboard size={16} /> },
  { label: "Customers", href: "/caller/customers", icon: <Users size={16} /> },
  { label: "Projects", href: "/caller/projects", icon: <FolderKanban size={16} /> },
  { label: "Transactions", href: "/caller/transactions", icon: <Receipt size={16} /> },
];

const ADMIN_NAV: NavItem[] = [
  { label: "Dashboard", href: "/admin/dashboard", icon: <LayoutDashboard size={16} /> },
  { label: "Caller Approvals", href: "/admin/callers", icon: <UserCheck size={16} /> },
  { label: "Customers", href: "/admin/customers", icon: <Users size={16} /> },
  { label: "Projects", href: "/admin/projects", icon: <FolderKanban size={16} /> },
  { label: "Transactions", href: "/admin/transactions", icon: <Receipt size={16} /> },
];

export function Sidebar() {
  const { user, signOut } = useAuth();
  const pathname = usePathname();
  const navItems = user?.role === "admin" ? ADMIN_NAV : CALLER_NAV;

  return (
    <aside style={{
      display: "flex", flexDirection: "column",
      width: "232px", height: "100vh",
      backgroundColor: "#ffffff",
      borderRight: "1px solid #e5e7eb",
    }}>
      {/* Logo */}
      <div style={{
        display: "flex", alignItems: "center", gap: "0.6rem",
        padding: "1.1rem 1.25rem",
        borderBottom: "1px solid #f3f4f6",
      }}>
        <div style={{
          width: "32px", height: "32px", borderRadius: "8px",
          background: "#1d4ed8",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          <Image src="/doorknob-logo.png" alt="DoorKnob" width={20} height={20}
            style={{ filter: "brightness(0) invert(1)", objectFit: "contain" }} />
        </div>
        <div>
          <p style={{ fontSize: "0.875rem", fontWeight: 700, color: "#111827", lineHeight: 1 }}>DoorKnob</p>
          <p style={{ fontSize: "0.7rem", color: "#9ca3af", marginTop: "0.15rem" }}>
            {user?.role === "admin" ? "Admin Panel" : "Sales Panel"}
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: "auto", padding: "0.75rem 0.5rem" }}>
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "flex", alignItems: "center", gap: "0.625rem",
                padding: "0.55rem 0.875rem",
                borderRadius: "10px",
                marginBottom: "2px",
                fontSize: "0.875rem", fontWeight: isActive ? 500 : 400,
                color: isActive ? "#1d4ed8" : "#6b7280",
                backgroundColor: isActive ? "#eff6ff" : "transparent",
                textDecoration: "none",
                borderLeft: isActive ? "2px solid #2563eb" : "2px solid transparent",
                transition: "all 0.15s ease",
              }}
            >
              <span style={{ color: isActive ? "#2563eb" : "#9ca3af" }}>{item.icon}</span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {isActive && <ChevronRight size={14} style={{ color: "#93c5fd" }} />}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{
        borderTop: "1px solid #f3f4f6",
        padding: "0.75rem 0.5rem",
      }}>
        {user?.role === "caller" && (
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "0.4rem 0.875rem",
            borderRadius: "8px", marginBottom: "0.5rem",
            border: "1px solid",
            ...(user.tier === "gold"
              ? { background: "#fefce8", borderColor: "#fde047", color: "#854d0e" }
              : user.tier === "silver"
              ? { background: "#f8fafc", borderColor: "#cbd5e1", color: "#475569" }
              : { background: "#fff7ed", borderColor: "#fed7aa", color: "#9a3412" }),
          }}>
            <span style={{ fontSize: "0.72rem", fontWeight: 500 }}>Tier</span>
            <span style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "capitalize" }}>
              {TIER_LABELS[user.tier]}
            </span>
          </div>
        )}

        <div style={{
          display: "flex", alignItems: "center", gap: "0.625rem",
          padding: "0.5rem 0.75rem", marginBottom: "0.25rem",
        }}>
          <div style={{
            width: "28px", height: "28px", borderRadius: "50%",
            background: "#eff6ff", color: "#2563eb",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "0.7rem", fontWeight: 700, flexShrink: 0,
          }}>
            {user?.name?.charAt(0).toUpperCase() ?? "U"}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: "0.8rem", fontWeight: 500, color: "#111827", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {user?.name}
            </p>
            <p style={{ fontSize: "0.7rem", color: "#9ca3af", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {user?.email}
            </p>
          </div>
        </div>

        <button
          onClick={signOut}
          style={{
            display: "flex", alignItems: "center", gap: "0.5rem",
            width: "100%", padding: "0.5rem 0.875rem",
            borderRadius: "8px", border: "none",
            background: "none", cursor: "pointer",
            fontSize: "0.8rem", color: "#ef4444",
            transition: "background 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#fef2f2")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
        >
          <LogOut size={14} /> Sign Out
        </button>
      </div>
    </aside>
  );
}
