/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import MobileMenu from "@/components/v3/MobileMenu";

// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export default function Header() {
  return (
    <>
    <header className="v3" style={{ position: "relative", zIndex: "30", background: "#0C51A3" }}>
      <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", minHeight: "70px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "19px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "35px" }}>
          <Link href="/" aria-label="IGDISCO home" style={{ display: "flex", alignItems: "center", gap: "6px", minHeight: "44px", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "20px", fontWeight: "700", letterSpacing: "-.02em" }}>
            <img src="/assets/v3/logow.png" alt="" style={{ width: "44px", height: "auto", display: "block" }} />
            IGDISCO
          </Link>
          <nav aria-label="Main" data-nav="" style={{ display: "flex", gap: "22px", fontSize: "15px", fontWeight: "600" }}>
            <Link href="/products" style={{ color: "#e6eefb" }}>
              Products
            </Link>
            <Link href="/#catalog" style={{ color: "#e6eefb" }}>
              Services
            </Link>
            <Link href="/#disco" style={{ color: "#e6eefb" }}>
              D.I.S.C.O.
            </Link>
            <Link href="/#certifications" style={{ color: "#e6eefb" }}>
              Certifications
            </Link>
            <Link href="/pricing" style={{ color: "#e6eefb" }}>
              Pricing
            </Link>
            <Link href="/faqs" style={{ color: "#e6eefb" }}>
              Resources
            </Link>
          </nav>
        </div>
        <Link href="/consultation" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", boxSizing: "border-box", padding: "0 16px", borderRadius: "4px", background: "#ffffff", color: "#0C51A3", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "15px", fontWeight: "700" }} data-cta="">
          Free IT audit
        </Link>
        <MobileMenu />
      </div>
    </header>
    </>
  );
}
