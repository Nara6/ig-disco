import Link from "next/link";
import type { Metadata } from "next";
import FooterWithCta from "@/components/v3/FooterWithCta";

// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export const metadata: Metadata = {
  title: "Operations | IGDISCO",
  description: "Monitoring, logging, training and ongoing support from IGDISCO.",
};

export default function Page() {
  return (
    <>
      <div className="v3">
        <section id="top" style={{ position: "relative", overflow: "hidden", background: "#0C51A3", color: "#ffffff" }}>
          <span aria-hidden="true" style={{ position: "absolute", right: "-1%", bottom: "-.25em", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "min(624px, 94.4vw)", fontWeight: "700", lineHeight: "1", color: "#ffffff", opacity: ".09", pointerEvents: "none" }}>
            O
          </span>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", position: "relative", paddingTop: "clamp(32px, 4vw, 58px)", paddingBottom: "clamp(45px, 4.8vw, 70px)" }}>
            <p style={{ margin: "0 0 clamp(16px, 1.92vw, 26px)", fontSize: "16.5px", fontWeight: "600", color: "#e6eefb" }}>
              <Link href="/#disco" style={{ color: "#ffffff", textDecoration: "underline", textUnderlineOffset: "5px" }}>
                D.I.S.C.O.
              </Link>
              <span aria-hidden="true" style={{ margin: "0 8px" }}>
                /
              </span>
              Operations
            </p>
            <h1 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(35px, 4.16vw, 60px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", textWrap: "balance" }}>
              Operations
            </h1>
            <p style={{ margin: "clamp(10px, 1.28vw, 18px) 0 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(21px, 2.29vw, 32.5px)", fontWeight: "700", lineHeight: "1.08", letterSpacing: "-.03em", color: "#7fdcff" }}>
              Keep everything in rhythm.
            </p>
            <div style={{ marginTop: "clamp(32px, 3.68vw, 54px)", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "26px 38px" }}>
              <p style={{ margin: "0", maxWidth: "464px", fontSize: "clamp(17.5px, 1.48vw, 19.5px)", lineHeight: "1.5", color: "#e6eefb" }}>
                Bring monitoring, logs, alerting, and ongoing optimization together to understand system health and act where it matters.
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
              Two services under
              {" "}
              <span style={{ color: "#0C51A3" }}>
                Operations.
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
                      {"Monitoring & logging solutions"}
                    </h3>
                    <p style={{ margin: "11px 0 0", fontSize: "16px", lineHeight: "1.5", color: "#475066" }}>
                      Prometheus · Grafana · Datadog · ELK Stack · Graylog
                    </p>
                  </div>
                </div>
                <ul style={{ flex: "1.3 1 320px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", fontSize: "17px", lineHeight: "1.5", color: "#2b3448" }}>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Proactive infrastructure and application monitoring.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Centralized log management with ELK Stack, Graylog, or cloud-native tooling.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Real-time performance tracking, alerting, and incident management with custom dashboards.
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
                      {"Training & ongoing support"}
                    </h3>
                    <p style={{ margin: "11px 0 0", fontSize: "16px", lineHeight: "1.5", color: "#475066" }}>
                      {"Assessment & planning · Team enablement · Continuous support"}
                    </p>
                  </div>
                </div>
                <ul style={{ flex: "1.3 1 320px", minWidth: "0", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "11px", fontSize: "17px", lineHeight: "1.5", color: "#2b3448" }}>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Assessment of your current infrastructure and processes, then an adoption strategy.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Training that helps your team adopt DevOps practices with confidence.
                    </span>
                  </li>
                  <li style={{ display: "flex", gap: "11px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", width: "6px", height: "6px", marginTop: ".62em", background: "#0C51A3" }}></span>
                    <span>
                      Ongoing support so the practices stick long after go-live.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section style={{ background: "#0a1020", color: "#ffffff" }}>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)" }}>
            <p style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(27px, 2.97vw, 43.5px)", fontWeight: "700", lineHeight: "1.06", letterSpacing: "-.04em" }}>
              {"Monitoring & logging."}
              <br />
              Incident response.
              <br />
              <span style={{ color: "#7fdcff" }}>
                {"Training & support."}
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
              <Link href="/cloud" style={{ display: "block", padding: "16px 18px 18px", border: "1px solid #d9dee8", color: "#0a1020" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "42.5px", fontWeight: "700", lineHeight: ".9", letterSpacing: "-.04em" }}>
                  C
                </span>
                <span style={{ display: "block", marginTop: "13px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: "700" }}>
                  Cloud
                </span>
              </Link>
              <span aria-current="page" style={{ display: "block", padding: "16px 18px 18px", background: "#0C51A3", border: "1px solid #0C51A3", color: "#ffffff" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "42.5px", fontWeight: "700", lineHeight: ".9", letterSpacing: "-.04em" }}>
                  O
                </span>
                <span style={{ display: "block", marginTop: "13px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18px", fontWeight: "700" }}>
                  Operations
                </span>
              </span>
            </nav>
          </div>
        </section>
      </div>
      <FooterWithCta />
    </>
  );
}
