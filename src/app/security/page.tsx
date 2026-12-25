import Link from "next/link";
import type { Metadata } from "next";
import FooterWithCta from "@/components/v3/FooterWithCta";

// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export const metadata: Metadata = {
  title: "Security | IGDISCO",
  description: "Managed SOC, penetration testing, security assessment and DevSecOps from IGDISCO.",
};

export default function Page() {
  return (
    <>
      <div className="v3">
        <section id="top" style={{ position: "relative", overflow: "hidden", background: "#0C51A3", color: "#ffffff" }}>
          <span aria-hidden="true" style={{ position: "absolute", right: "-1%", bottom: "-.25em", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "min(624px, 94.4vw)", fontWeight: "700", lineHeight: "1", color: "#ffffff", opacity: ".09", pointerEvents: "none" }}>
            S
          </span>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", position: "relative", paddingTop: "clamp(32px, 4vw, 58px)", paddingBottom: "clamp(45px, 4.8vw, 70px)" }}>
            <p style={{ margin: "0 0 clamp(16px, 1.92vw, 26px)", fontSize: "16.5px", fontWeight: "600", color: "#e6eefb" }}>
              <Link href="/#disco" style={{ color: "#ffffff", textDecoration: "underline", textUnderlineOffset: "5px" }}>
                D.I.S.C.O.
              </Link>
              <span aria-hidden="true" style={{ margin: "0 8px" }}>
                /
              </span>
              Security
            </p>
            <h1 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(35px, 4.16vw, 60px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", textWrap: "balance" }}>
              Security
            </h1>
            <p style={{ margin: "clamp(10px, 1.28vw, 18px) 0 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(21px, 2.29vw, 32.5px)", fontWeight: "700", lineHeight: "1.08", letterSpacing: "-.03em", color: "#7fdcff" }}>
              Confidence, built in.
            </p>
            <div style={{ marginTop: "clamp(32px, 3.68vw, 54px)", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "26px 38px" }}>
              <p style={{ margin: "0", maxWidth: "464px", fontSize: "clamp(17.5px, 1.48vw, 19.5px)", lineHeight: "1.5", color: "#e6eefb" }}>
                Protect the systems you depend on with security scanning, artifact management, and compliance checks woven into your pipelines.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "13px 22px" }}>
                <Link href="/consultation" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", boxSizing: "border-box", padding: "0 24px", borderRadius: "4px", background: "#ffffff", color: "#0C51A3", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700" }}>
                  Let’s talk
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0C51A3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </Link>
                <a href="#included" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700", color: "#ffffff", textDecoration: "underline", textDecorationThickness: "2px", textUnderlineOffset: "7px" }}>
                  See what’s included
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="included" style={{ background: "#ffffff" }}>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)" }}>
            <p style={{ margin: "0 0 16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: "700", color: "#0C51A3" }}>
              <span aria-hidden="true" style={{ width: "7px", height: "7px", background: "currentColor", flexShrink: "0" }}></span>
              What’s included
            </p>
            <h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(29px, 2.6vw, 36.5px)", fontWeight: "700", lineHeight: "1.04", letterSpacing: "-.03em", color: "#0a1020", textWrap: "balance" }}>
              Four services under
              {" "}
              <span style={{ color: "#0C51A3" }}>
                Security.
              </span>
            </h2>
            <div style={{ marginTop: "clamp(32px, 4vw, 58px)", borderTop: "2px solid #0a1020" }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "18px 38px", padding: "clamp(22px, 2.56vw, 35px) 0", borderBottom: "1px solid #d9dee8" }}>
                <div style={{ flex: "1 1 272px", minWidth: "0", display: "flex", gap: "18px" }}>
                  <span aria-hidden="true" style={{ flexShrink: "0", paddingTop: ".55em", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "16.5px", fontWeight: "700", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
                    01
                  </span>
                  <div>
                    <h3 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(21px, 1.88vw, 26.5px)", fontWeight: "700", lineHeight: "1.08", letterSpacing: "-.025em", color: "#0a1020" }}>
                      Managed SOC
                      <span style={{ marginLeft: "8px", padding: "3px 7px 2px", background: "#0C51A3", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", verticalAlign: ".5em" }}>
                        NEW
                      </span>
                    </h3>
                    <p style={{ margin: "11px 0 0", fontSize: "16px", lineHeight: "1.5", color: "#475066" }}>
                      Monitoring · Custom detection rules
                    </p>
                  </div>
                </div>
                <ul style={{ flex: "1.3 1 320px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", fontSize: "17px", lineHeight: "1.5", color: "#2b3448" }}>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Your systems monitored by our security team.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Detection rules we write and maintain ourselves.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Alerts checked by a person, with clear next steps for you.
                    </span>
                  </li>
                </ul>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "18px 38px", padding: "clamp(22px, 2.56vw, 35px) 0", borderBottom: "1px solid #d9dee8" }}>
                <div style={{ flex: "1 1 272px", minWidth: "0", display: "flex", gap: "18px" }}>
                  <span aria-hidden="true" style={{ flexShrink: "0", paddingTop: ".55em", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "16.5px", fontWeight: "700", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
                    02
                  </span>
                  <div>
                    <h3 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(21px, 1.88vw, 26.5px)", fontWeight: "700", lineHeight: "1.08", letterSpacing: "-.025em", color: "#0a1020" }}>
                      Penetration testing
                      <span style={{ marginLeft: "8px", padding: "3px 7px 2px", background: "#0C51A3", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", verticalAlign: ".5em" }}>
                        NEW
                      </span>
                    </h3>
                    <p style={{ margin: "11px 0 0", fontSize: "16px", lineHeight: "1.5", color: "#475066" }}>
                      Security testing · Findings report
                    </p>
                  </div>
                </div>
                <ul style={{ flex: "1.3 1 320px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", fontSize: "17px", lineHeight: "1.5", color: "#2b3448" }}>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      We test your systems the way an attacker would.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      A clear report of what we found and what to fix first.
                    </span>
                  </li>
                </ul>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "18px 38px", padding: "clamp(22px, 2.56vw, 35px) 0", borderBottom: "1px solid #d9dee8" }}>
                <div style={{ flex: "1 1 272px", minWidth: "0", display: "flex", gap: "18px" }}>
                  <span aria-hidden="true" style={{ flexShrink: "0", paddingTop: ".55em", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "16.5px", fontWeight: "700", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
                    03
                  </span>
                  <div>
                    <h3 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(21px, 1.88vw, 26.5px)", fontWeight: "700", lineHeight: "1.08", letterSpacing: "-.025em", color: "#0a1020" }}>
                      {"Security assessment & monitoring"}
                      <span style={{ marginLeft: "8px", padding: "3px 7px 2px", background: "#0C51A3", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", verticalAlign: ".5em" }}>
                        NEW
                      </span>
                    </h3>
                    <p style={{ margin: "11px 0 0", fontSize: "16px", lineHeight: "1.5", color: "#475066" }}>
                      Assessment · SIEM · Alert triage
                    </p>
                  </div>
                </div>
                <ul style={{ flex: "1.3 1 320px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", fontSize: "17px", lineHeight: "1.5", color: "#2b3448" }}>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Review of your systems, access, and exposure.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Security event monitoring and alert triage.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Clear findings, in order of what to fix first.
                    </span>
                  </li>
                </ul>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "18px 38px", padding: "clamp(22px, 2.56vw, 35px) 0", borderBottom: "1px solid #d9dee8" }}>
                <div style={{ flex: "1 1 272px", minWidth: "0", display: "flex", gap: "18px" }}>
                  <span aria-hidden="true" style={{ flexShrink: "0", paddingTop: ".55em", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "16.5px", fontWeight: "700", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
                    04
                  </span>
                  <div>
                    <h3 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(21px, 1.88vw, 26.5px)", fontWeight: "700", lineHeight: "1.08", letterSpacing: "-.025em", color: "#0a1020" }}>
                      Security integration (DevSecOps)
                    </h3>
                    <p style={{ margin: "11px 0 0", fontSize: "16px", lineHeight: "1.5", color: "#475066" }}>
                      Pipeline scanning · Artifact management · Compliance checks
                    </p>
                  </div>
                </div>
                <ul style={{ flex: "1.3 1 320px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", fontSize: "17px", lineHeight: "1.5", color: "#2b3448" }}>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Security scanning, artifact management, and compliance checks built into pipelines.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Security practices folded into the DevOps workflow, not bolted on afterwards.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Secure software development from the first commit to production.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <Link href="/products#shield" style={{ marginTop: "38px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px 32px", boxSizing: "border-box", padding: "clamp(19px, 2.4vw, 29px)", border: "2px solid #0a1020", color: "#0a1020" }}>
              <span style={{ flexShrink: "0", width: "83px", display: "flex", justifyContent: "center" }}>
                <svg width="82" height="82" style={{ display: "block", overflow: "visible" }} viewBox="0 0 120 120" aria-hidden="true">
                  <defs>
                    <linearGradient id="gDx" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#662D91" />
                      <stop offset="0.5" stopColor="#92278F" />
                      <stop offset="1" stopColor="#00B3F0" />
                    </linearGradient>
                  </defs>
                  <rect x="4" y="4" width="112" height="112" rx="28" fill="url(#gDx)" />
                  <g aria-hidden="true" transform="translate(60 58.5) scale(0.62)">
                    <path fillRule="evenodd" fill="#FFFFFF" fillOpacity="0.38" d="M59.4 52.8 L19.2 17.0 L16.9 19.4 L15.7 20.3 L11.7 22.9 L9.8 23.8 L6.8 24.9 L4.5 25.4 L2.3 25.7 L-2.3 25.7 L-4.0 25.5 L-6.9 24.9 L-8.5 24.3 L-10.6 23.5 L-13.5 21.8 L-16.2 19.9 L-18.8 17.4 L-19.0 17.4 L-53.9 47.4 L-59.6 52.3 L-59.5 52.5 L-52.1 53.7 L-48.2 54.2 L-43.4 54.4 L-43.2 54.5 L-36.5 54.5 L-36.4 54.4 L-33.3 54.3 L-27.9 53.5 L-23.4 52.4 L-20.0 51.4 L-17.1 50.2 L-14.5 48.9 L-10.8 46.6 L-7.2 43.8 L-4.3 41.0 L-2.7 39.1 L-0.1 35.6 L0.1 35.5 L2.7 39.1 L5.0 41.8 L7.7 44.5 L10.3 46.7 L13.7 49.0 L16.9 50.6 L19.8 51.8 L22.5 52.6 L28.4 53.9 L31.8 54.4 L36.6 54.6 L36.8 54.7 L42.6 54.7 L42.7 54.6 L48.3 54.4 L54.8 53.6 Z M-1.8 -21.8 L-5.0 -21.3 L-8.5 -20.1 L-12.1 -18.2 L-14.6 -16.2 L-16.1 -14.7 L-17.6 -12.9 L-18.9 -10.9 L-20.6 -7.2 L-21.1 -5.9 L-21.7 -2.9 L-21.8 1.2 L-21.0 5.5 L-19.8 8.8 L-18.7 10.9 L-17.6 12.6 L-16.0 14.7 L-14.3 16.4 L-12.5 17.8 L-10.9 18.9 L-7.4 20.6 L-5.7 21.2 L-2.9 21.8 L-1.0 22.1 L1.3 22.1 L3.2 21.8 L6.1 21.2 L8.6 20.2 L10.8 19.1 L13.5 17.3 L16.4 14.4 L17.5 13.0 L19.2 10.2 L20.9 6.2 L21.6 2.6 L21.7 -2.2 L21.3 -5.1 L20.6 -7.4 L19.0 -10.9 L16.9 -14.1 L13.9 -17.0 L12.2 -18.3 L9.9 -19.6 L6.1 -21.1 L1.8 -21.8 Z M2.5 -78.1 L2.5 -25.8 L6.7 -25.1 L9.3 -24.2 L12.1 -22.9 L15.0 -21.1 L17.2 -19.4 L20.1 -16.3 L21.7 -14.2 L23.8 -10.5 L24.9 -7.7 L25.6 -4.6 L25.9 -1.6 L25.9 1.0 L25.5 4.4 L25.0 6.6 L23.5 10.6 L21.9 13.3 L61.8 49.4 L62.5 49.9 L62.7 49.9 L63.9 43.4 L64.5 37.5 L64.6 34.2 L64.8 34.1 L64.8 30.8 L64.9 30.7 L64.8 26.5 L64.6 26.4 L64.6 25.0 L64.3 21.8 L63.2 15.9 L61.7 10.7 L60.2 6.9 L57.7 2.3 L55.0 -1.5 L51.6 -5.3 L48.5 -7.9 L44.9 -10.5 L40.2 -13.1 L35.1 -15.1 L32.6 -15.9 L31.0 -16.2 L30.7 -16.4 L32.0 -20.2 L33.1 -24.8 L33.6 -29.0 L33.6 -33.7 L33.2 -37.5 L32.4 -41.1 L31.1 -45.2 L29.8 -48.3 L27.7 -52.5 L25.5 -56.0 L21.4 -61.3 L18.2 -65.0 L13.4 -69.7 L11.6 -71.4 L6.4 -75.5 Z M-1.6 -78.3 L-5.5 -75.6 L-10.5 -71.6 L-14.3 -68.2 L-19.0 -63.5 L-22.7 -59.1 L-25.2 -55.7 L-27.8 -51.5 L-29.6 -47.9 L-31.1 -44.2 L-32.5 -39.7 L-33.2 -36.0 L-33.3 -33.4 L-33.4 -33.3 L-33.3 -28.8 L-32.9 -25.7 L-31.8 -21.2 L-30.3 -16.8 L-33.3 -15.9 L-36.0 -14.9 L-41.8 -12.2 L-46.7 -9.2 L-49.4 -7.1 L-52.6 -4.1 L-55.1 -1.3 L-57.7 2.4 L-58.7 4.0 L-60.5 7.7 L-62.4 12.6 L-63.6 17.1 L-64.3 21.6 L-64.6 24.9 L-64.6 26.5 L-64.8 26.6 L-64.8 33.8 L-64.6 33.9 L-64.5 37.3 L-63.7 44.2 L-62.6 49.5 L-21.6 13.7 L-22.5 12.3 L-24.2 8.6 L-25.2 5.6 L-25.8 2.2 L-25.9 -1.9 L-25.7 -4.0 L-25.0 -7.5 L-23.9 -10.5 L-22.5 -13.2 L-19.9 -16.6 L-17.4 -19.1 L-14.2 -21.6 L-11.6 -23.1 L-8.5 -24.4 L-5.1 -25.4 L-1.8 -25.8 Z" />
                  </g>
                  <path d="M60 22 L90 32 V58 C90 76 77 88 60 97 C43 88 30 76 30 58 V32 Z" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinejoin="round" />
                  <text x="60" y="78" textAnchor="middle" fontFamily="'Barlow Semi Condensed','Bahnschrift',sans-serif" fontWeight="700" fontSize="56" fill="#FFFFFF">
                    S
                  </text>
                </svg>
              </span>
              <span style={{ flex: "1 1 336px", minWidth: "0" }}>
                <span style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", fontSize: "15px", fontWeight: "700", color: "#0C51A3" }}>
                  Our product
                  <span style={{ display: "inline-block", padding: "6px 7px 5px", border: "1.5px solid currentColor", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", letterSpacing: ".04em" }}>
                    COMING 2027
                  </span>
                </span>
                <span style={{ display: "block", marginTop: "11px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(24px, 2.18vw, 29.5px)", fontWeight: "700", lineHeight: "1.05", letterSpacing: "-.03em" }}>
                  DISCO Shield
                </span>
                <span style={{ display: "block", marginTop: "8px", maxWidth: "496px", fontSize: "17px", lineHeight: "1.5", color: "#475066" }}>
                  Our security scanner. It checks your source code and your cloud accounts for security problems.
                </span>
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700", color: "#0C51A3" }}>
                See the product
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0C51A3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </span>
            </Link>
            <Link href="/products#khael" style={{ marginTop: "19px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px 32px", boxSizing: "border-box", padding: "clamp(19px, 2.4vw, 29px)", border: "2px solid #0a1020", color: "#0a1020" }}>
              <span style={{ flexShrink: "0", width: "83px", display: "flex", justifyContent: "center" }}>
                <svg width="75" height="93" style={{ display: "block", overflow: "visible" }} viewBox="0 -14 160 198" aria-hidden="true">
                  <defs>
                    <linearGradient id="gH2x" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#662D91" />
                      <stop offset="0.3" stopColor="#92278F" />
                      <stop offset="0.9" stopColor="#00B3F0" />
                    </linearGradient>
                    <filter id="eyeH2x" x="-60%" y="-60%" width="220%" height="220%">
                      <feGaussianBlur stdDeviation="2" result="b" />
                      <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <linearGradient id="shH2x" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.22" />
                      <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <ellipse cx="62" cy="172" rx="14" ry="7" fill="#0A1F4F" />
                  <ellipse cx="98" cy="172" rx="14" ry="7" fill="#0A1F4F" />
                  <g className="dk-bob">
                    <ellipse cx="17" cy="104" rx="10" ry="16" transform="rotate(18 17 104)" fill="#662D91" stroke="#0A1F4F" strokeWidth="5" />
                    <ellipse cx="144" cy="78" rx="10" ry="16" transform="rotate(-32 144 78)" fill="#662D91" stroke="#0A1F4F" strokeWidth="5" />
                    <g transform="translate(80 10.6) rotate(-6) scale(0.28)">
                      <path fillRule="evenodd" fill="#00B3F0" stroke="#0A1F4F" strokeWidth="12" strokeLinejoin="round" paintOrder="stroke" d="M59.4 52.8 L19.2 17.0 L16.9 19.4 L15.7 20.3 L11.7 22.9 L9.8 23.8 L6.8 24.9 L4.5 25.4 L2.3 25.7 L-2.3 25.7 L-4.0 25.5 L-6.9 24.9 L-8.5 24.3 L-10.6 23.5 L-13.5 21.8 L-16.2 19.9 L-18.8 17.4 L-19.0 17.4 L-53.9 47.4 L-59.6 52.3 L-59.5 52.5 L-52.1 53.7 L-48.2 54.2 L-43.4 54.4 L-43.2 54.5 L-36.5 54.5 L-36.4 54.4 L-33.3 54.3 L-27.9 53.5 L-23.4 52.4 L-20.0 51.4 L-17.1 50.2 L-14.5 48.9 L-10.8 46.6 L-7.2 43.8 L-4.3 41.0 L-2.7 39.1 L-0.1 35.6 L0.1 35.5 L2.7 39.1 L5.0 41.8 L7.7 44.5 L10.3 46.7 L13.7 49.0 L16.9 50.6 L19.8 51.8 L22.5 52.6 L28.4 53.9 L31.8 54.4 L36.6 54.6 L36.8 54.7 L42.6 54.7 L42.7 54.6 L48.3 54.4 L54.8 53.6 Z M-1.8 -21.8 L-5.0 -21.3 L-8.5 -20.1 L-12.1 -18.2 L-14.6 -16.2 L-16.1 -14.7 L-17.6 -12.9 L-18.9 -10.9 L-20.6 -7.2 L-21.1 -5.9 L-21.7 -2.9 L-21.8 1.2 L-21.0 5.5 L-19.8 8.8 L-18.7 10.9 L-17.6 12.6 L-16.0 14.7 L-14.3 16.4 L-12.5 17.8 L-10.9 18.9 L-7.4 20.6 L-5.7 21.2 L-2.9 21.8 L-1.0 22.1 L1.3 22.1 L3.2 21.8 L6.1 21.2 L8.6 20.2 L10.8 19.1 L13.5 17.3 L16.4 14.4 L17.5 13.0 L19.2 10.2 L20.9 6.2 L21.6 2.6 L21.7 -2.2 L21.3 -5.1 L20.6 -7.4 L19.0 -10.9 L16.9 -14.1 L13.9 -17.0 L12.2 -18.3 L9.9 -19.6 L6.1 -21.1 L1.8 -21.8 Z M2.5 -78.1 L2.5 -25.8 L6.7 -25.1 L9.3 -24.2 L12.1 -22.9 L15.0 -21.1 L17.2 -19.4 L20.1 -16.3 L21.7 -14.2 L23.8 -10.5 L24.9 -7.7 L25.6 -4.6 L25.9 -1.6 L25.9 1.0 L25.5 4.4 L25.0 6.6 L23.5 10.6 L21.9 13.3 L61.8 49.4 L62.5 49.9 L62.7 49.9 L63.9 43.4 L64.5 37.5 L64.6 34.2 L64.8 34.1 L64.8 30.8 L64.9 30.7 L64.8 26.5 L64.6 26.4 L64.6 25.0 L64.3 21.8 L63.2 15.9 L61.7 10.7 L60.2 6.9 L57.7 2.3 L55.0 -1.5 L51.6 -5.3 L48.5 -7.9 L44.9 -10.5 L40.2 -13.1 L35.1 -15.1 L32.6 -15.9 L31.0 -16.2 L30.7 -16.4 L32.0 -20.2 L33.1 -24.8 L33.6 -29.0 L33.6 -33.7 L33.2 -37.5 L32.4 -41.1 L31.1 -45.2 L29.8 -48.3 L27.7 -52.5 L25.5 -56.0 L21.4 -61.3 L18.2 -65.0 L13.4 -69.7 L11.6 -71.4 L6.4 -75.5 Z M-1.6 -78.3 L-5.5 -75.6 L-10.5 -71.6 L-14.3 -68.2 L-19.0 -63.5 L-22.7 -59.1 L-25.2 -55.7 L-27.8 -51.5 L-29.6 -47.9 L-31.1 -44.2 L-32.5 -39.7 L-33.2 -36.0 L-33.3 -33.4 L-33.4 -33.3 L-33.3 -28.8 L-32.9 -25.7 L-31.8 -21.2 L-30.3 -16.8 L-33.3 -15.9 L-36.0 -14.9 L-41.8 -12.2 L-46.7 -9.2 L-49.4 -7.1 L-52.6 -4.1 L-55.1 -1.3 L-57.7 2.4 L-58.7 4.0 L-60.5 7.7 L-62.4 12.6 L-63.6 17.1 L-64.3 21.6 L-64.6 24.9 L-64.6 26.5 L-64.8 26.6 L-64.8 33.8 L-64.6 33.9 L-64.5 37.3 L-63.7 44.2 L-62.6 49.5 L-21.6 13.7 L-22.5 12.3 L-24.2 8.6 L-25.2 5.6 L-25.8 2.2 L-25.9 -1.9 L-25.7 -4.0 L-25.0 -7.5 L-23.9 -10.5 L-22.5 -13.2 L-19.9 -16.6 L-17.4 -19.1 L-14.2 -21.6 L-11.6 -23.1 L-8.5 -24.4 L-5.1 -25.4 L-1.8 -25.8 Z" />
                    </g>
                    <path d="M80 22 L136 42 V92 C136 128 112 150 80 166 C48 150 24 128 24 92 V42 Z" fill="url(#gH2x)" stroke="#0A1F4F" strokeWidth="5" strokeLinejoin="round" />
                    <path d="M80 22 L136 42 V92 C136 128 112 150 80 166 C48 150 24 128 24 92 V42 Z" fill="url(#shH2x)" />
                    <path d="M80 31 L127 48 V92 C127 122 107 141 80 155 C53 141 33 122 33 92 V48 Z" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="3" strokeLinejoin="round" />
                    <rect x="42" y="56" width="76" height="34" rx="17" fill="#0B1030" stroke="#0A1F4F" strokeWidth="3" />
                    <g className="dk-blink" filter="url(#eyeH2x)" fill="#00E5FF">
                      <ellipse cx="64" cy="73" rx="8" ry="9.5" />
                      <ellipse cx="96" cy="73" rx="8" ry="9.5" />
                    </g>
                    <path d="M71 99 Q80 107 89 99" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
                    <circle cx="80" cy="128" r="16" fill="#FFFFFF" stroke="#0A1F4F" strokeWidth="4.5" />
                    <text x="80" y="136.5" textAnchor="middle" fontFamily="Audiowide,'Barlow Semi Condensed',sans-serif" fontSize="24" fill="#0C51A3">
                      S
                    </text>
                    <line x1="141" y1="68" x2="138" y2="88" stroke="#0A1F4F" strokeWidth="6" strokeLinecap="round" />
                    <line x1="141" y1="68" x2="138" y2="88" stroke="#00B3F0" strokeWidth="2.4" strokeLinecap="round" />
                    <circle cx="143" cy="54" r="12" fill="#E6FBFF" fillOpacity="0.55" stroke="#0A1F4F" strokeWidth="4.5" />
                    <circle cx="143" cy="54" r="12" fill="none" stroke="#00B3F0" strokeWidth="1.6" />
                    <path d="M136 50 Q138 44 145 43" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                  </g>
                </svg>
              </span>
              <span style={{ flex: "1 1 336px", minWidth: "0" }}>
                <span style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", fontSize: "15px", fontWeight: "700", color: "#0C51A3" }}>
                  Our product
                  <span style={{ display: "inline-block", padding: "6px 7px 5px", border: "1.5px solid currentColor", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", letterSpacing: ".04em" }}>
                    COMING SOON
                  </span>
                </span>
                <span style={{ display: "block", marginTop: "11px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(24px, 2.18vw, 29.5px)", fontWeight: "700", lineHeight: "1.05", letterSpacing: "-.03em" }}>
                  DISCO Khael
                </span>
                <span style={{ display: "block", marginTop: "8px", maxWidth: "496px", fontSize: "17px", lineHeight: "1.5", color: "#475066" }}>
                  Our penetration testing product. More details are on the way.
                </span>
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700", color: "#0C51A3" }}>
                See the product
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0C51A3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </span>
            </Link>
          </div>
        </section>
        <section style={{ background: "#0a1020", color: "#ffffff" }}>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)" }}>
            <p style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(27px, 2.97vw, 43.5px)", fontWeight: "700", lineHeight: "1.06", letterSpacing: "-.04em" }}>
              DevSecOps.
              <br />
              Compliance checks.
              <br />
              <span style={{ color: "#7fdcff" }}>
                Infrastructure protection.
              </span>
            </p>
          </div>
        </section>
        <section style={{ background: "#ffffff", borderTop: "1px solid #d9dee8" }}>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(38px, 4vw, 58px)", paddingBottom: "clamp(45px, 4.8vw, 70px)" }}>
            <p style={{ margin: "0 0 16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: "700", color: "#0C51A3" }}>
              <span aria-hidden="true" style={{ width: "7px", height: "7px", background: "currentColor", flexShrink: "0" }}></span>
              All five disciplines
            </p>
            <nav aria-label="D.I.S.C.O. services" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 120px), 1fr))", gap: "13px" }}>
              <Link href="/devops" style={{ display: "block", padding: "16px 18px 18px", border: "1px solid #d9dee8", color: "#0a1020" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "42.5px", fontWeight: "700", lineHeight: ".9", letterSpacing: "-.04em" }}>
                  D
                </span>
                <span style={{ display: "block", marginTop: "13px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: "700" }}>
                  DevOps
                </span>
              </Link>
              <Link href="/infrastructure" style={{ display: "block", padding: "16px 18px 18px", border: "1px solid #d9dee8", color: "#0a1020" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "42.5px", fontWeight: "700", lineHeight: ".9", letterSpacing: "-.04em" }}>
                  I
                </span>
                <span style={{ display: "block", marginTop: "13px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: "700" }}>
                  Infrastructure
                </span>
              </Link>
              <span aria-current="page" style={{ display: "block", padding: "16px 18px 18px", background: "#0C51A3", border: "1px solid #0C51A3", color: "#ffffff" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "42.5px", fontWeight: "700", lineHeight: ".9", letterSpacing: "-.04em" }}>
                  S
                </span>
                <span style={{ display: "block", marginTop: "13px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: "700" }}>
                  Security
                </span>
              </span>
              <Link href="/cloud" style={{ display: "block", padding: "16px 18px 18px", border: "1px solid #d9dee8", color: "#0a1020" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "42.5px", fontWeight: "700", lineHeight: ".9", letterSpacing: "-.04em" }}>
                  C
                </span>
                <span style={{ display: "block", marginTop: "13px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: "700" }}>
                  Cloud
                </span>
              </Link>
              <Link href="/operations" style={{ display: "block", padding: "16px 18px 18px", border: "1px solid #d9dee8", color: "#0a1020" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "42.5px", fontWeight: "700", lineHeight: ".9", letterSpacing: "-.04em" }}>
                  O
                </span>
                <span style={{ display: "block", marginTop: "13px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: "700" }}>
                  Operations
                </span>
              </Link>
            </nav>
          </div>
        </section>
      </div>
      <FooterWithCta />
    </>
  );
}
