/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Year from "./Year";

// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export default function Footer() {
  return (
    <>
    <footer className="v3" style={{ background: "#0a1020", color: "#b9c4dc" }}>
      <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)" }}>
        <div style={{ padding: "27px 0 30px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px 32px" }}>
          <Link href="/" aria-label="IGDISCO home" style={{ display: "flex", alignItems: "center", gap: "6px", minHeight: "44px", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "19px", fontWeight: "700", letterSpacing: "-.02em" }}>
            <img src="/assets/v3/logow.png" alt="" style={{ width: "44px", height: "auto", display: "block" }} />
            IGDISCO
          </Link>
          <nav aria-label="Footer" style={{ display: "flex", flexWrap: "wrap", gap: "6px 22px", fontSize: "15px", fontWeight: "600" }}>
            <Link href="/#catalog" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#e6eefb" }}>
              Services
            </Link>
            <Link href="/#certifications" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#e6eefb" }}>
              Certifications
            </Link>
            <Link href="/about" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#e6eefb" }}>
              About
            </Link>
            <Link href="/faqs" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#e6eefb" }}>
              Questions
            </Link>
            <Link href="/consultation" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#e6eefb" }}>
              Consultation
            </Link>
          </nav>
          <p style={{ margin: "0", fontSize: "14.5px" }}>
            © <Year built={new Date().getFullYear()} /> IGDISCO. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
    </>
  );
}
