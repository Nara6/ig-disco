import Link from "next/link";

// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export default function Products() {
  return (
    <>
    <section id="products" style={{ background: "#f3f6fb" }}>
      <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)" }}>
        <p style={{ margin: "0 0 16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: "700", color: "#0C51A3" }}>
          <span aria-hidden="true" style={{ width: "7px", height: "7px", background: "currentColor", flexShrink: "0" }}></span>
          Our products
        </p>
        <h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(29px, 2.6vw, 36.5px)", fontWeight: "700", lineHeight: "1.04", letterSpacing: "-.03em", color: "#0a1020", textWrap: "balance" }}>
          Our own
          {" "}
          <span style={{ color: "#0C51A3" }}>
            products.
          </span>
        </h2>
        <div style={{ marginTop: "clamp(32px, 4vw, 58px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 256px), 1fr))", gap: "19px" }}>
          <Link href="/products#shield" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "45px", minHeight: "304px", boxSizing: "border-box", padding: "clamp(22px, 2.72vw, 38px)", background: "#0C51A3", color: "#ffffff" }}>
            <span style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
              <span style={{ fontSize: "16px", fontWeight: "700", color: "#e6eefb" }}>
                Code and cloud security scanning
              </span>
              <span style={{ display: "inline-block", padding: "6px 7px 5px", border: "1.5px solid currentColor", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", letterSpacing: ".04em" }}>
                COMING 2027
              </span>
            </span>
            <span>
              <span style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(34px, 2.53vw, 34.5px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em" }}>
                DISCO
                <br />
                Shield
              </span>
              <span style={{ display: "block", marginTop: "14px", maxWidth: "368px", fontSize: "17.5px", lineHeight: "1.5", color: "#e6eefb" }}>
                Our security scanner. It checks your source code and your cloud accounts for security problems.
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "22px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700" }}>
                See the product
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </span>
            </span>
          </Link>
          <Link href="/products#dcloud" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "45px", minHeight: "304px", boxSizing: "border-box", padding: "clamp(22px, 2.72vw, 38px)", background: "#0a1020", color: "#ffffff" }}>
            <span style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
              <span style={{ fontSize: "16px", fontWeight: "700", color: "#b9c4dc" }}>
                Self-service cloud
              </span>
              <span style={{ display: "inline-block", padding: "6px 7px 5px", border: "1.5px solid currentColor", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", letterSpacing: ".04em" }}>
                COMING 2027
              </span>
            </span>
            <span>
              <span style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(34px, 2.53vw, 34.5px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em" }}>
                DISCO
                <br />
                Cloud
              </span>
              <span style={{ display: "block", marginTop: "14px", maxWidth: "368px", fontSize: "17.5px", lineHeight: "1.5", color: "#b9c4dc" }}>
                Our own cloud platform. Your team creates what it needs, when it needs it.
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "22px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700" }}>
                See the product
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </span>
            </span>
          </Link>
          <Link href="/products#khael" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "45px", minHeight: "304px", boxSizing: "border-box", padding: "clamp(22px, 2.72vw, 38px)", background: "#ffffff", color: "#0a1020" }}>
            <span style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
              <span style={{ fontSize: "16px", fontWeight: "700", color: "#475066" }}>
                Penetration testing
              </span>
              <span style={{ display: "inline-block", padding: "6px 7px 5px", border: "1.5px solid currentColor", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", letterSpacing: ".04em" }}>
                COMING SOON
              </span>
            </span>
            <span>
              <span style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(34px, 2.53vw, 34.5px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em" }}>
                DISCO
                <br />
                Khael
              </span>
              <span style={{ display: "block", marginTop: "14px", maxWidth: "368px", fontSize: "17.5px", lineHeight: "1.5", color: "#475066" }}>
                Our penetration testing product. More details are on the way.
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "22px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700" }}>
                See the product
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a1020" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
    </>
  );
}
