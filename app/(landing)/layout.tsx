import { ReactNode } from "react";

// Landing page has its own dark aesthetic — isolated from the white dashboard
export default function LandingLayout({ children }: { children: ReactNode }) {
  return <div style={{ backgroundColor: "#07090c", minHeight: "100vh" }}>{children}</div>;
}
