/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Metadata } from "next";
import FooterWithCta from "@/components/v3/FooterWithCta";

// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export const metadata: Metadata = {
  title: "Products | IGDISCO",
  description: "Three products of our own: DISCO Shield, DISCO Cloud and DISCO Khael.",
};

export default function Page() {
  return (
    <>
      <div className="v3">
        <section id="top" style={{ position: "relative", overflow: "hidden", background: "#0C51A3", color: "#ffffff" }}>
          <img src="/assets/v3/logow.png" alt="" aria-hidden="true" style={{ position: "absolute", right: "-9%", bottom: "-136px", width: "min(624px, 120vw)", height: "auto", opacity: ".1", pointerEvents: "none" }} />
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", position: "relative", paddingTop: "clamp(32px, 4vw, 58px)", paddingBottom: "clamp(45px, 4.8vw, 70px)" }}>
            <p style={{ margin: "0 0 clamp(16px, 1.92vw, 26px)", fontSize: "16.5px", fontWeight: "600", color: "#e6eefb" }}>
              <Link href="/" style={{ color: "#ffffff", textDecoration: "underline", textUnderlineOffset: "5px" }}>
                Home
              </Link>
              <span aria-hidden="true" style={{ margin: "0 8px" }}>
                /
              </span>
              Products
            </p>
            <h1 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(35px, 4.16vw, 60px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", textWrap: "balance" }}>
              Products
            </h1>
            <p style={{ margin: "clamp(10px, 1.28vw, 18px) 0 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(21px, 2.29vw, 32.5px)", fontWeight: "700", lineHeight: "1.08", letterSpacing: "-.03em", color: "#7fdcff" }}>
              Three products of our own.
            </p>
            <div style={{ marginTop: "clamp(32px, 3.68vw, 54px)", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "26px 38px" }}>
              <p style={{ margin: "0", maxWidth: "464px", fontSize: "clamp(17.5px, 1.48vw, 19.5px)", lineHeight: "1.5", color: "#e6eefb" }}>
                We build the tools we run for our clients. All three are on the way.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "13px 22px" }}>
                <Link href="/consultation" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", boxSizing: "border-box", padding: "0 24px", borderRadius: "4px", background: "#ffffff", color: "#0C51A3", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700" }}>
                  Let’s talk
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0C51A3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section id="shield" style={{ background: "#ffffff" }}>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "32px 51px" }}>
            <div style={{ flex: "1 1 320px", minWidth: "0" }}>
              <p style={{ margin: "0 0 18px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "11px", fontSize: "16px", fontWeight: "700", color: "#0C51A3" }}>
                Code and cloud security scanning
                <span style={{ display: "inline-block", padding: "6px 7px 5px", border: "1.5px solid currentColor", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", letterSpacing: ".04em" }}>
                  COMING 2027
                </span>
              </p>
              <h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(35px, 3.13vw, 45px)", fontWeight: "700", lineHeight: ".98", letterSpacing: "-.04em", color: "#0a1020" }}>
                DISCO
                <br />
                Shield
              </h2>
            </div>
            <div style={{ flex: "1.2 1 352px", minWidth: "0" }}>
              <p style={{ margin: "0 0 26px", fontSize: "clamp(18px, 1.56vw, 20.5px)", lineHeight: "1.5", color: "#2b3448" }}>
                Our security scanner. It checks your source code and your cloud accounts for security problems.
              </p>
              <ul style={{ listStyle: "none", margin: "0 0 29px", padding: "0", borderTop: "2px solid #0a1020" }}>
                <li style={{ padding: "14px 0", borderBottom: "1px solid #d9dee8", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18.5px", fontWeight: "700", letterSpacing: "-.015em", color: "#0a1020" }}>
                  Scans your source code for security issues
                </li>
                <li style={{ padding: "14px 0", borderBottom: "1px solid #d9dee8", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18.5px", fontWeight: "700", letterSpacing: "-.015em", color: "#0a1020" }}>
                  Scans your cloud setup across three clouds
                  <span style={{ display: "block", marginTop: "6px", fontFamily: "var(--font-plus-jakarta), 'Plus Jakarta Sans', sans-serif", fontSize: "16px", fontWeight: "500", letterSpacing: "0", color: "#475066" }}>
                    AWS · Microsoft Azure · Huawei Cloud
                  </span>
                </li>
                <li style={{ padding: "14px 0", borderBottom: "1px solid #d9dee8", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18.5px", fontWeight: "700", letterSpacing: "-.015em", color: "#0a1020" }}>
                  Checks against more than 5 compliance frameworks
                  <span style={{ display: "block", marginTop: "6px", fontFamily: "var(--font-plus-jakarta), 'Plus Jakarta Sans', sans-serif", fontSize: "16px", fontWeight: "500", letterSpacing: "0", color: "#475066" }}>
                    Including ISO 27001 · SOC 2 · PCI DSS · CIS
                  </span>
                </li>
              </ul>
              <Link href="/consultation" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", boxSizing: "border-box", padding: "0 24px", borderRadius: "4px", background: "#0C51A3", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700" }}>
                Ask about early access
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
        <section id="dcloud" style={{ background: "#f3f6fb" }}>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "32px 51px" }}>
            <div style={{ flex: "1 1 320px", minWidth: "0" }}>
              <p style={{ margin: "0 0 18px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "11px", fontSize: "16px", fontWeight: "700", color: "#0C51A3" }}>
                Self-service cloud
                <span style={{ display: "inline-block", padding: "6px 7px 5px", border: "1.5px solid currentColor", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", letterSpacing: ".04em" }}>
                  COMING 2027
                </span>
              </p>
              <h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(35px, 3.13vw, 45px)", fontWeight: "700", lineHeight: ".98", letterSpacing: "-.04em", color: "#0a1020" }}>
                DISCO
                <br />
                Cloud
              </h2>
            </div>
            <div style={{ flex: "1.2 1 352px", minWidth: "0" }}>
              <p style={{ margin: "0 0 26px", fontSize: "clamp(18px, 1.56vw, 20.5px)", lineHeight: "1.5", color: "#2b3448" }}>
                Our own cloud platform. Your team creates what it needs, when it needs it.
              </p>
              <ul style={{ listStyle: "none", margin: "0 0 29px", padding: "0", borderTop: "2px solid #0a1020" }}>
                <li style={{ padding: "14px 0", borderBottom: "1px solid #d9dee8", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18.5px", fontWeight: "700", letterSpacing: "-.015em", color: "#0a1020" }}>
                  Self-service for each of your projects
                </li>
                <li style={{ padding: "14px 0", borderBottom: "1px solid #d9dee8", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18.5px", fontWeight: "700", letterSpacing: "-.015em", color: "#0a1020" }}>
                  Capacity dashboards
                </li>
                <li style={{ padding: "14px 0", borderBottom: "1px solid #d9dee8", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18.5px", fontWeight: "700", letterSpacing: "-.015em", color: "#0a1020" }}>
                  Per-project quotas
                </li>
              </ul>
              <Link href="/consultation" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", boxSizing: "border-box", padding: "0 24px", borderRadius: "4px", background: "#0a1020", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700" }}>
                Ask about early access
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
        <section id="khael" style={{ background: "#ffffff" }}>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "32px 51px" }}>
            <div style={{ flex: "1 1 320px", minWidth: "0" }}>
              <p style={{ margin: "0 0 18px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "11px", fontSize: "16px", fontWeight: "700", color: "#0C51A3" }}>
                Penetration testing
                <span style={{ display: "inline-block", padding: "6px 7px 5px", border: "1.5px solid currentColor", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "13.5px", fontWeight: "700", lineHeight: "1", letterSpacing: ".04em" }}>
                  COMING SOON
                </span>
              </p>
              <h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(35px, 3.13vw, 45px)", fontWeight: "700", lineHeight: ".98", letterSpacing: "-.04em", color: "#0a1020" }}>
                DISCO
                <br />
                Khael
              </h2>
            </div>
            <div style={{ flex: "1.2 1 352px", minWidth: "0" }}>
              <p style={{ margin: "0 0 26px", fontSize: "clamp(18px, 1.56vw, 20.5px)", lineHeight: "1.5", color: "#2b3448" }}>
                Our penetration testing product. More details are on the way.
              </p>
              <Link href="/consultation" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", boxSizing: "border-box", padding: "0 24px", borderRadius: "4px", background: "#0C51A3", color: "#ffffff", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700" }}>
                Ask about early access
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </div>
      <FooterWithCta />
    </>
  );
}
