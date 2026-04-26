"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

const navLinks = [
  { href: "/dashboard/home", label: "Home" },
  { href: "/dashboard/sales", label: "Sales" },
  { href: "/dashboard/task", label: "Task" },
  { href: "/dashboard/mail", label: "Client's Mail" },
  { href: "/dashboard/team", label: "Team" },
];

export default function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav
      style={{
        background: "rgba(0, 0, 0, 0.9)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 32px",
        position: "sticky",
        top: 0,
        zIndex: 50,
        gap: 0,
        flexShrink: 0,
        fontFamily: "var(--font-primary), var(--font-secondary), system-ui, sans-serif",
      }}
    >
      {/* Inner container for centering content */}
      <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
      {/* Logo */}
      <Link href="/dashboard/home" style={{ textDecoration: "none", marginRight: "32px", flexShrink: 0 }}>
        <span
          style={{
            fontSize: "36px",
            fontWeight: 400,
            color: "#ffffff",
            letterSpacing: "0.1em",
            fontFamily: "var(--font-primary), monospace",
            userSelect: "none",
            textTransform: "uppercase",
          }}
        >
          OPAL
        </span>
      </Link>

      {/* Nav links */}
      <div style={{ display: "flex", gap: "4px", flex: 1, justifyContent: "center" }}>
        {navLinks.map((link) => {
          const isActive =
            pathname === link.href ||
            (link.href !== "/dashboard/home" && pathname.startsWith(link.href));

          return (
            <Link key={link.href} href={link.href} style={{ textDecoration: "none" }}>
              <motion.div
                whileHover={
                  !isActive
                    ? { backgroundColor: "rgba(255, 255, 255, 0.1)" }
                    : {}
                }
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: "12px 24px",
                  borderRadius: "16px",
                  fontSize: "14px",
                  fontWeight: isActive ? 700 : 400,
                  color: isActive ? "#000000" : "#ffffff",
                  backgroundColor: isActive ? "#ffffff" : "transparent",
                  cursor: "pointer",
                  whiteSpace: "nowrap" as const,
                  userSelect: "none" as const,
                  transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                  fontFamily: "var(--font-secondary), sans-serif",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {link.label}
              </motion.div>
            </Link>
          );
        })}
      </div>

      {/* User avatar + name */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          flexShrink: 0,
          marginLeft: "auto",
        }}
      >
        <span
          style={{
            fontSize: "16px",
            color: "#ffffff",
            fontWeight: 600,
            fontFamily: "var(--font-secondary), sans-serif",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          ANUJ
        </span>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "16px",
            overflow: "hidden",
            cursor: "pointer",
            border: "2px solid rgba(255,255,255,0.3)",
          }}
        >
          <img
            src="https://ik.imagekit.io/yrpp2zi5o/1000079928~2.jpg?updatedAt=1775317290256"
            alt="ANUJ"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </motion.div>
      </div>
      </div>
    </nav>
  );
}
