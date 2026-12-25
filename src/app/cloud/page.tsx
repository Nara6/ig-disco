/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Metadata } from "next";
import FooterWithCta from "@/components/v3/FooterWithCta";

// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export const metadata: Metadata = {
  title: "Cloud | IGDISCO",
  description: "Cloud migration, cloud infrastructure management, and backup and disaster recovery from a certified team.",
};

export default function Page() {
  return (
    <>
      <div className="v3">
        <section id="top" style={{ position: "relative", overflow: "hidden", background: "#0C51A3", color: "#ffffff" }}>
          <span aria-hidden="true" style={{ position: "absolute", right: "-1%", bottom: "-.25em", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "min(624px, 94.4vw)", fontWeight: "700", lineHeight: "1", color: "#ffffff", opacity: ".09", pointerEvents: "none" }}>
            C
          </span>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", position: "relative", paddingTop: "clamp(32px, 4vw, 58px)", paddingBottom: "clamp(45px, 4.8vw, 70px)" }}>
            <p style={{ margin: "0 0 clamp(16px, 1.92vw, 26px)", fontSize: "16.5px", fontWeight: "600", color: "#e6eefb" }}>
              <Link href="/#disco" style={{ color: "#ffffff", textDecoration: "underline", textUnderlineOffset: "5px" }}>
                D.I.S.C.O.
              </Link>
              <span aria-hidden="true" style={{ margin: "0 8px" }}>
                /
              </span>
              Cloud
            </p>
            <h1 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(35px, 4.16vw, 60px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", textWrap: "balance" }}>
              Cloud
            </h1>
            <p style={{ margin: "clamp(10px, 1.28vw, 18px) 0 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(21px, 2.29vw, 32.5px)", fontWeight: "700", lineHeight: "1.08", letterSpacing: "-.03em", color: "#7fdcff" }}>
              Make room for what’s next.
            </p>
            <div style={{ marginTop: "clamp(32px, 3.68vw, 54px)", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "26px 38px" }}>
              <p style={{ margin: "0", maxWidth: "464px", fontSize: "clamp(17.5px, 1.48vw, 19.5px)", lineHeight: "1.5", color: "#e6eefb" }}>
                Move forward with a considered migration strategy, high-availability architecture, and cloud spend that stays under control.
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
              Three services under
              {" "}
              <span style={{ color: "#0C51A3" }}>
                Cloud.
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
                      {"Cloud migration & readiness"}
                      <span style={{ marginLeft: "8px", padding: "3px 7px 2px", background: "#0C51A3", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", verticalAlign: ".5em" }}>
                        NEW
                      </span>
                    </h3>
                    <p style={{ margin: "11px 0 0", fontSize: "16px", lineHeight: "1.5", color: "#475066" }}>
                      Assessment · AWS · Azure · Huawei Cloud
                    </p>
                  </div>
                </div>
                <ul style={{ flex: "1.3 1 320px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", fontSize: "17px", lineHeight: "1.5", color: "#2b3448" }}>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Assessment of what to move, what to keep, and what to retire.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      A staged migration plan with a way back at every step.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Handover and training, so your team knows the new setup.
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
                      Cloud infrastructure management
                    </h3>
                    <p style={{ margin: "11px 0 0", fontSize: "16px", lineHeight: "1.5", color: "#475066" }}>
                      AWS · Microsoft Azure · Huawei Cloud
                    </p>
                  </div>
                </div>
                <ul style={{ flex: "1.3 1 320px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", fontSize: "17px", lineHeight: "1.5", color: "#2b3448" }}>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      High availability and auto-scaling configuration.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Cloud performance monitoring and governance.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Disaster recovery planning and implementation.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Cost optimization strategies that reduce cloud spend.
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
                      {"Backup & disaster recovery"}
                      <span style={{ marginLeft: "8px", padding: "3px 7px 2px", background: "#0C51A3", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", verticalAlign: ".5em" }}>
                        NEW
                      </span>
                    </h3>
                    <p style={{ margin: "11px 0 0", fontSize: "16px", lineHeight: "1.5", color: "#475066" }}>
                      Backup design · Recovery testing
                    </p>
                  </div>
                </div>
                <ul style={{ flex: "1.3 1 320px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", fontSize: "17px", lineHeight: "1.5", color: "#2b3448" }}>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Backup design that matches how much data you can afford to lose.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Recovery plans written down, then tested.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Offsite and cross-region copies.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <Link href="/products#dcloud" style={{ marginTop: "38px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px 32px", boxSizing: "border-box", padding: "clamp(19px, 2.4vw, 29px)", border: "2px solid #0a1020", color: "#0a1020" }}>
              <span style={{ flex: "1 1 336px", minWidth: "0" }}>
                <span style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", fontSize: "15px", fontWeight: "700", color: "#0C51A3" }}>
                  Our product
                  <span style={{ display: "inline-block", padding: "6px 7px 5px", border: "1.5px solid currentColor", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", letterSpacing: ".04em" }}>
                    COMING 2027
                  </span>
                </span>
                <span style={{ display: "block", marginTop: "11px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(24px, 2.18vw, 29.5px)", fontWeight: "700", lineHeight: "1.05", letterSpacing: "-.03em" }}>
                  DISCO Cloud
                </span>
                <span style={{ display: "block", marginTop: "8px", maxWidth: "496px", fontSize: "17px", lineHeight: "1.5", color: "#475066" }}>
                  Our own cloud platform. Your team creates what it needs, when it needs it.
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
        <section id="experts" style={{ background: "#f3f6fb" }}>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "32px 51px" }}>
            <div style={{ flex: "1 1 288px", minWidth: "0" }}>
              <p style={{ margin: "0 0 16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: "700", color: "#0C51A3" }}>
                <span aria-hidden="true" style={{ width: "7px", height: "7px", background: "currentColor", flexShrink: "0" }}></span>
                Who handles it
              </p>
              <h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(29px, 2.6vw, 36.5px)", fontWeight: "700", lineHeight: "1.04", letterSpacing: "-.03em", color: "#0a1020", textWrap: "balance" }}>
                Handled by
                {" "}
                <span style={{ color: "#0C51A3" }}>
                  professionals.
                </span>
              </h2>
            </div>
            <div style={{ flex: "1.45 1 352px", minWidth: "0" }}>
              <div style={{ borderTop: "2px solid #0a1020", paddingTop: "21px" }}>
                <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "21.5px", fontWeight: "700", letterSpacing: "-.02em", color: "#0a1020" }}>
                  Cloud specialists
                </h3>
                <p style={{ margin: "0", maxWidth: "448px", fontSize: "17px", lineHeight: "1.55", color: "#475066" }}>
                  Plan migrations, design for high availability, and keep cloud spend under control.
                </p>
                <ul style={{ listStyle: "none", margin: "26px 0 0", padding: "0", display: "flex", flexWrap: "wrap", gap: "19px 26px" }}>
                  <li style={{ textAlign: "center" }}>
                    <img src="/assets/v3/saa.png" alt="AWS Certified Solutions Architect – Associate" style={{ width: "77px", height: "77px", objectFit: "contain", display: "block", mixBlendMode: "multiply" }} />
                    <span style={{ display: "block", marginTop: "8px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17.5px", fontWeight: "700", color: "#0a1020", fontVariantNumeric: "tabular-nums" }}>
                      × 5
                    </span>
                  </li>
                  <li style={{ textAlign: "center" }}>
                    <img src="/assets/v3/sap.png" alt="AWS Certified Solutions Architect – Professional" style={{ width: "77px", height: "77px", objectFit: "contain", display: "block", mixBlendMode: "multiply" }} />
                    <span style={{ display: "block", marginTop: "8px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17.5px", fontWeight: "700", color: "#0a1020", fontVariantNumeric: "tabular-nums" }}>
                      × 1
                    </span>
                  </li>
                  <li style={{ textAlign: "center" }}>
                    <img src="/assets/v3/hw.png" alt="Huawei Cloud HCIA-Cloud Service" style={{ width: "77px", height: "77px", objectFit: "contain", display: "block", mixBlendMode: "multiply" }} />
                    <span style={{ display: "block", marginTop: "8px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17.5px", fontWeight: "700", color: "#0a1020", fontVariantNumeric: "tabular-nums" }}>
                      × 5
                    </span>
                  </li>
                  <li style={{ textAlign: "center" }}>
                    <img src="/assets/v3/az.png" alt="Microsoft Certified: Azure Fundamentals" style={{ width: "77px", height: "77px", objectFit: "contain", display: "block", mixBlendMode: "multiply" }} />
                    <span style={{ display: "block", marginTop: "8px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17.5px", fontWeight: "700", color: "#0a1020", fontVariantNumeric: "tabular-nums" }}>
                      × 1
                    </span>
                  </li>
                </ul>
                <p style={{ margin: "26px 0 0", paddingTop: "18px", borderTop: "1px solid #d9dee8", fontSize: "16.5px", fontWeight: "600", color: "#0a1020" }}>
                  Part of the
                  {" "}
                  <Link href="/#certifications" style={{ textDecoration: "underline", textUnderlineOffset: "4px" }}>
                    16 cloud certifications
                  </Link>
                  {" "}
                  our engineers hold.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ background: "#0a1020", color: "#ffffff" }}>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)" }}>
            <p style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(27px, 2.97vw, 43.5px)", fontWeight: "700", lineHeight: "1.06", letterSpacing: "-.04em" }}>
              Cloud migration.
              <br />
              Disaster recovery.
              <br />
              <span style={{ color: "#7fdcff" }}>
                Cost optimization.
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
              <Link href="/security" style={{ display: "block", padding: "16px 18px 18px", border: "1px solid #d9dee8", color: "#0a1020" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "42.5px", fontWeight: "700", lineHeight: ".9", letterSpacing: "-.04em" }}>
                  S
                </span>
                <span style={{ display: "block", marginTop: "13px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: "700" }}>
                  Security
                </span>
              </Link>
              <span aria-current="page" style={{ display: "block", padding: "16px 18px 18px", background: "#0C51A3", border: "1px solid #0C51A3", color: "#ffffff" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "42.5px", fontWeight: "700", lineHeight: ".9", letterSpacing: "-.04em" }}>
                  C
                </span>
                <span style={{ display: "block", marginTop: "13px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: "700" }}>
                  Cloud
                </span>
              </span>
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
