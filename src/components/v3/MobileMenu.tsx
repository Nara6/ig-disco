"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS: [string, string][] = [
  ["Products", "/products"],
  ["Services", "/#catalog"],
  ["D.I.S.C.O.", "/#disco"],
  ["Certifications", "/#certifications"],
  ["About", "/about"],
  ["Pricing", "/pricing"],
  ["Resources", "/faqs"],
  ["Free IT audit", "/consultation"],
];

// The menu shown on phones and tablets, where the main navigation is hidden.
export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div data-mnav="" style={{ position: "relative" }}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="v3-mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        style={{ width: "46px", height: "46px", border: "1.5px solid #ffffff", borderRadius: "4px", background: "transparent", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}
      >
        {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </button>
      {open && (
        <nav
          id="v3-mobile-menu"
          aria-label="Menu"
          style={{ position: "absolute", right: 0, top: "56px", width: "min(280px, calc(100vw - 40px))", boxSizing: "border-box", padding: "8px", background: "#ffffff", borderRadius: "4px", boxShadow: "0 20px 50px rgba(10, 16, 32, 0.34), 0 0 0 1px rgba(10, 16, 32, 0.14)", display: "flex", flexDirection: "column" }}
        >
          {LINKS.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              style={{ display: "flex", alignItems: "center", minHeight: "48px", padding: "0 14px", borderRadius: "4px", color: "#0a1020", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: 700 }}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
