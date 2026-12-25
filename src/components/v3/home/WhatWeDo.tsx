import Link from "next/link";

// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export default function WhatWeDo() {
  return (
    <>
    <section id="catalog" style={{ background: "#ffffff" }}>
      <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)" }}>
        <p style={{ margin: "0 0 16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: "700", color: "#0C51A3" }}>
          <span aria-hidden="true" style={{ width: "7px", height: "7px", background: "currentColor", flexShrink: "0" }}></span>
          What we do
        </p>
        <h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(29px, 2.6vw, 36.5px)", fontWeight: "700", lineHeight: "1.04", letterSpacing: "-.03em", color: "#0a1020", textWrap: "balance" }}>
          It all comes together.
          <br />
          That’s
          {" "}
          <span style={{ color: "#0C51A3" }}>
            D.I.S.C.O.
          </span>
        </h2>
        <div id="disco" style={{ marginTop: "clamp(32px, 4vw, 58px)", borderTop: "2px solid #0a1020" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 26px", padding: "clamp(18px, 1.92vw, 24px) 0", borderBottom: "1px solid #d9dee8" }}>
            <span aria-hidden="true" style={{ flex: "0 0 clamp(51px, 6.4vw, 90px)", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(48px, 3.42vw, 48px)", fontWeight: "700", lineHeight: ".82", letterSpacing: "-.04em", color: "#0C51A3" }}>
              D
            </span>
            <div style={{ flex: "1 1 192px", minWidth: "0" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(22px, 2vw, 28px)", fontWeight: "700", lineHeight: "1.05", letterSpacing: "-.025em", color: "#0a1020" }}>
                <Link href="/devops" style={{ display: "inline-flex", alignItems: "center", gap: ".3em", color: "inherit" }}>
                  DevOps
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0C51A3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </Link>
              </h3>
              <p style={{ margin: "6px 0 0", fontSize: "16.5px", lineHeight: "1.4", color: "#475066" }}>
                Keep delivery moving.
              </p>
            </div>
            <ul style={{ flex: "1.5 1 304px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "8px", fontSize: "17px", fontWeight: "600", lineHeight: "1.35", color: "#0a1020" }}>
              <li>
                CI/CD pipeline management
              </li>
              <li>
                {"Kubernetes deployment & management"}
              </li>
              <li>
                {"Infrastructure as code & automation"}
              </li>
            </ul>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 26px", padding: "clamp(18px, 1.92vw, 24px) 0", borderBottom: "1px solid #d9dee8" }}>
            <span aria-hidden="true" style={{ flex: "0 0 clamp(51px, 6.4vw, 90px)", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(48px, 3.42vw, 48px)", fontWeight: "700", lineHeight: ".82", letterSpacing: "-.04em", color: "#0C51A3" }}>
              I
            </span>
            <div style={{ flex: "1 1 192px", minWidth: "0" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(22px, 2vw, 28px)", fontWeight: "700", lineHeight: "1.05", letterSpacing: "-.025em", color: "#0a1020" }}>
                <Link href="/infrastructure" style={{ display: "inline-flex", alignItems: "center", gap: ".3em", color: "inherit" }}>
                  Infrastructure
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0C51A3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </Link>
              </h3>
              <p style={{ margin: "6px 0 0", fontSize: "16.5px", lineHeight: "1.4", color: "#475066" }}>
                Build a solid foundation.
              </p>
            </div>
            <ul style={{ flex: "1.5 1 304px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "8px", fontSize: "17px", fontWeight: "600", lineHeight: "1.35", color: "#0a1020" }}>
              <li>
                Infrastructure monitoring
              </li>
              <li>
                Private cloud
                <span style={{ marginLeft: "8px", padding: "3px 7px 2px", background: "#0C51A3", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", verticalAlign: "2px" }}>
                  NEW
                </span>
              </li>
            </ul>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 26px", padding: "clamp(18px, 1.92vw, 24px) 0", borderBottom: "1px solid #d9dee8" }}>
            <span aria-hidden="true" style={{ flex: "0 0 clamp(51px, 6.4vw, 90px)", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(48px, 3.42vw, 48px)", fontWeight: "700", lineHeight: ".82", letterSpacing: "-.04em", color: "#0C51A3" }}>
              S
            </span>
            <div style={{ flex: "1 1 192px", minWidth: "0" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(22px, 2vw, 28px)", fontWeight: "700", lineHeight: "1.05", letterSpacing: "-.025em", color: "#0a1020" }}>
                <Link href="/security" style={{ display: "inline-flex", alignItems: "center", gap: ".3em", color: "inherit" }}>
                  Security
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0C51A3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </Link>
              </h3>
              <p style={{ margin: "6px 0 0", fontSize: "16.5px", lineHeight: "1.4", color: "#475066" }}>
                Confidence, built in.
              </p>
            </div>
            <ul style={{ flex: "1.5 1 304px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "8px", fontSize: "17px", fontWeight: "600", lineHeight: "1.35", color: "#0a1020" }}>
              <li>
                Managed SOC
                <span style={{ marginLeft: "8px", padding: "3px 7px 2px", background: "#0C51A3", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", verticalAlign: "2px" }}>
                  NEW
                </span>
              </li>
              <li>
                Penetration testing
                <span style={{ marginLeft: "8px", padding: "3px 7px 2px", background: "#0C51A3", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", verticalAlign: "2px" }}>
                  NEW
                </span>
              </li>
              <li>
                {"Security assessment & monitoring"}
                <span style={{ marginLeft: "8px", padding: "3px 7px 2px", background: "#0C51A3", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", verticalAlign: "2px" }}>
                  NEW
                </span>
              </li>
              <li>
                Security integration (DevSecOps)
              </li>
            </ul>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 26px", padding: "clamp(18px, 1.92vw, 24px) 0", borderBottom: "1px solid #d9dee8" }}>
            <span aria-hidden="true" style={{ flex: "0 0 clamp(51px, 6.4vw, 90px)", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(48px, 3.42vw, 48px)", fontWeight: "700", lineHeight: ".82", letterSpacing: "-.04em", color: "#0C51A3" }}>
              C
            </span>
            <div style={{ flex: "1 1 192px", minWidth: "0" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(22px, 2vw, 28px)", fontWeight: "700", lineHeight: "1.05", letterSpacing: "-.025em", color: "#0a1020" }}>
                <Link href="/cloud" style={{ display: "inline-flex", alignItems: "center", gap: ".3em", color: "inherit" }}>
                  Cloud
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0C51A3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </Link>
              </h3>
              <p style={{ margin: "6px 0 0", fontSize: "16.5px", lineHeight: "1.4", color: "#475066" }}>
                Make room for what’s next.
              </p>
            </div>
            <ul style={{ flex: "1.5 1 304px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "8px", fontSize: "17px", fontWeight: "600", lineHeight: "1.35", color: "#0a1020" }}>
              <li>
                {"Cloud migration & readiness"}
                <span style={{ marginLeft: "8px", padding: "3px 7px 2px", background: "#0C51A3", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", verticalAlign: "2px" }}>
                  NEW
                </span>
              </li>
              <li>
                Cloud infrastructure management
              </li>
              <li>
                {"Backup & disaster recovery"}
                <span style={{ marginLeft: "8px", padding: "3px 7px 2px", background: "#0C51A3", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", verticalAlign: "2px" }}>
                  NEW
                </span>
              </li>
            </ul>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 26px", padding: "clamp(18px, 1.92vw, 24px) 0", borderBottom: "1px solid #d9dee8" }}>
            <span aria-hidden="true" style={{ flex: "0 0 clamp(51px, 6.4vw, 90px)", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(48px, 3.42vw, 48px)", fontWeight: "700", lineHeight: ".82", letterSpacing: "-.04em", color: "#0C51A3" }}>
              O
            </span>
            <div style={{ flex: "1 1 192px", minWidth: "0" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(22px, 2vw, 28px)", fontWeight: "700", lineHeight: "1.05", letterSpacing: "-.025em", color: "#0a1020" }}>
                <Link href="/operations" style={{ display: "inline-flex", alignItems: "center", gap: ".3em", color: "inherit" }}>
                  Operations
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0C51A3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </Link>
              </h3>
              <p style={{ margin: "6px 0 0", fontSize: "16.5px", lineHeight: "1.4", color: "#475066" }}>
                Keep everything in rhythm.
              </p>
            </div>
            <ul style={{ flex: "1.5 1 304px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "8px", fontSize: "17px", fontWeight: "600", lineHeight: "1.35", color: "#0a1020" }}>
              <li>
                {"Monitoring & logging solutions"}
              </li>
              <li>
                {"Training & ongoing support"}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
