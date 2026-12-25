/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Metadata } from "next";
import FooterWithCta from "@/components/v3/FooterWithCta";

// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export const metadata: Metadata = {
  title: "About us | IGDISCO",
  description: "Technical minds. Human connections. Who IGDISCO is and what we promise.",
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
              About
            </p>
            <h1 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(35px, 4.16vw, 60px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", textWrap: "balance" }}>
              About us
            </h1>
            <p style={{ margin: "clamp(10px, 1.28vw, 18px) 0 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(21px, 2.29vw, 32.5px)", fontWeight: "700", lineHeight: "1.08", letterSpacing: "-.03em", color: "#7fdcff" }}>
              Technical minds. Human connections.
            </p>
            <div style={{ marginTop: "clamp(32px, 3.68vw, 54px)", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "26px 38px" }}>
              <p style={{ margin: "0", maxWidth: "464px", fontSize: "clamp(17.5px, 1.48vw, 19.5px)", lineHeight: "1.5", color: "#e6eefb" }}>
                Peace of mind starts with a connected approach to IT. We work alongside your team to understand the challenges, make the right calls, and build something that lasts.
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
        <section id="why" style={{ background: "#ffffff" }}>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)" }}>
            <div style={{ borderTop: "2px solid #0a1020" }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "11px 38px", padding: "clamp(26px, 3.2vw, 45px) 0", borderBottom: "1px solid #d9dee8" }}>
                <h2 style={{ flex: "0 0 160px", margin: "0", display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", fontWeight: "700", color: "#0C51A3" }}>
                  <span aria-hidden="true" style={{ width: "7px", height: "7px", background: "currentColor", flexShrink: "0" }}></span>
                  Our vision
                </h2>
                <p style={{ flex: "1 1 416px", minWidth: "0", margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(22px, 2.28vw, 32px)", fontWeight: "700", lineHeight: "1.1", letterSpacing: "-.03em", color: "#0a1020", textWrap: "balance" }}>
                  Everyone can
                  {" "}
                  <span style={{ color: "#0C51A3" }}>
                    party all night
                  </span>
                  {" "}
                  without worrying about infrastructure and security. It stays up, 24/7.
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "11px 38px", padding: "clamp(26px, 3.2vw, 45px) 0", borderBottom: "1px solid #d9dee8" }}>
                <h2 style={{ flex: "0 0 160px", margin: "0", display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", fontWeight: "700", color: "#0C51A3" }}>
                  <span aria-hidden="true" style={{ width: "7px", height: "7px", background: "currentColor", flexShrink: "0" }}></span>
                  Our mission
                </h2>
                <p style={{ flex: "1 1 416px", minWidth: "0", margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(22px, 2.28vw, 32px)", fontWeight: "700", lineHeight: "1.1", letterSpacing: "-.03em", color: "#0a1020", textWrap: "balance" }}>
                  Bringing cloud computing and security solutions to the world, and serving as a
                  {" "}
                  <span style={{ color: "#0C51A3" }}>
                    trusted source
                  </span>
                  {" "}
                  of infrastructure technology.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="name" style={{ background: "#0a1020", color: "#ffffff" }}>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)" }}>
            <p style={{ margin: "0 0 16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: "700", color: "#7fdcff" }}>
              <span aria-hidden="true" style={{ width: "7px", height: "7px", background: "currentColor", flexShrink: "0" }}></span>
              What’s in the name
            </p>
            <h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(29px, 2.6vw, 36.5px)", fontWeight: "700", lineHeight: "1.04", letterSpacing: "-.03em", color: "#ffffff", textWrap: "balance" }}>
              It all comes together.
              <br />
              That’s
              {" "}
              <span style={{ color: "#7fdcff" }}>
                D.I.S.C.O.
              </span>
            </h2>
            <nav aria-label="D.I.S.C.O. services" style={{ marginTop: "clamp(32px, 4vw, 58px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 120px), 1fr))", gap: "29px 22px" }}>
              <Link href="/devops" style={{ display: "block", borderTop: "1px solid #3a4460", paddingTop: "14px", color: "#ffffff" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(60.5px, 4.18vw, 60.5px)", fontWeight: "700", lineHeight: ".88", letterSpacing: "-.04em" }}>
                  D
                </span>
                <span style={{ display: "block", marginTop: "14px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "19.5px", fontWeight: "700", color: "#7fdcff" }}>
                  DevOps
                </span>
                <span style={{ display: "block", marginTop: "4px", fontSize: "16px", lineHeight: "1.45", color: "#b9c4dc" }}>
                  Keep delivery moving.
                </span>
              </Link>
              <Link href="/infrastructure" style={{ display: "block", borderTop: "1px solid #3a4460", paddingTop: "14px", color: "#ffffff" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(60.5px, 4.18vw, 60.5px)", fontWeight: "700", lineHeight: ".88", letterSpacing: "-.04em" }}>
                  I
                </span>
                <span style={{ display: "block", marginTop: "14px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "19.5px", fontWeight: "700", color: "#7fdcff" }}>
                  Infrastructure
                </span>
                <span style={{ display: "block", marginTop: "4px", fontSize: "16px", lineHeight: "1.45", color: "#b9c4dc" }}>
                  Build a solid foundation.
                </span>
              </Link>
              <Link href="/security" style={{ display: "block", borderTop: "1px solid #3a4460", paddingTop: "14px", color: "#ffffff" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(60.5px, 4.18vw, 60.5px)", fontWeight: "700", lineHeight: ".88", letterSpacing: "-.04em" }}>
                  S
                </span>
                <span style={{ display: "block", marginTop: "14px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "19.5px", fontWeight: "700", color: "#7fdcff" }}>
                  Security
                </span>
                <span style={{ display: "block", marginTop: "4px", fontSize: "16px", lineHeight: "1.45", color: "#b9c4dc" }}>
                  Confidence, built in.
                </span>
              </Link>
              <Link href="/cloud" style={{ display: "block", borderTop: "1px solid #3a4460", paddingTop: "14px", color: "#ffffff" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(60.5px, 4.18vw, 60.5px)", fontWeight: "700", lineHeight: ".88", letterSpacing: "-.04em" }}>
                  C
                </span>
                <span style={{ display: "block", marginTop: "14px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "19.5px", fontWeight: "700", color: "#7fdcff" }}>
                  Cloud
                </span>
                <span style={{ display: "block", marginTop: "4px", fontSize: "16px", lineHeight: "1.45", color: "#b9c4dc" }}>
                  Make room for what’s next.
                </span>
              </Link>
              <Link href="/operations" style={{ display: "block", borderTop: "1px solid #3a4460", paddingTop: "14px", color: "#ffffff" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(60.5px, 4.18vw, 60.5px)", fontWeight: "700", lineHeight: ".88", letterSpacing: "-.04em" }}>
                  O
                </span>
                <span style={{ display: "block", marginTop: "14px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "19.5px", fontWeight: "700", color: "#7fdcff" }}>
                  Operations
                </span>
                <span style={{ display: "block", marginTop: "4px", fontSize: "16px", lineHeight: "1.45", color: "#b9c4dc" }}>
                  Keep everything in rhythm.
                </span>
              </Link>
            </nav>
          </div>
        </section>
        <section id="promise" style={{ background: "#ffffff" }}>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)" }}>
            <p style={{ margin: "0 0 16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: "700", color: "#0C51A3" }}>
              <span aria-hidden="true" style={{ width: "7px", height: "7px", background: "currentColor", flexShrink: "0" }}></span>
              What you get
            </p>
            <h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(29px, 2.6vw, 36.5px)", fontWeight: "700", lineHeight: "1.04", letterSpacing: "-.03em", color: "#0a1020", textWrap: "balance" }}>
              You focus on life.
              <br />
              We focus on
              {" "}
              <span style={{ color: "#0C51A3" }}>
                your systems.
              </span>
            </h2>
            <ol style={{ listStyle: "none", margin: "clamp(32px, 4vw, 58px) 0 0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 224px), 1fr))", gap: "32px 26px" }}>
              <li style={{ borderTop: "2px solid #0a1020", paddingTop: "14px" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(40px, 2.84vw, 40px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", color: "#0C51A3" }}>
                  01
                </span>
                <h3 style={{ margin: "18px 0 6px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "20.5px", fontWeight: "700", lineHeight: "1.15", letterSpacing: "-.02em", color: "#0a1020" }}>
                  Ship without the bottlenecks.
                </h3>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.55", color: "#475066" }}>
                  Give your team a smoother path from idea to production with automated delivery workflows.
                </p>
              </li>
              <li style={{ borderTop: "2px solid #0a1020", paddingTop: "14px" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(40px, 2.84vw, 40px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", color: "#0C51A3" }}>
                  02
                </span>
                <h3 style={{ margin: "18px 0 6px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "20.5px", fontWeight: "700", lineHeight: "1.15", letterSpacing: "-.02em", color: "#0a1020" }}>
                  Build on a stronger foundation.
                </h3>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.55", color: "#475066" }}>
                  Make security part of your architecture, with practical controls woven into the way you work.
                </p>
              </li>
              <li style={{ borderTop: "2px solid #0a1020", paddingTop: "14px" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(40px, 2.84vw, 40px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", color: "#0C51A3" }}>
                  03
                </span>
                <h3 style={{ margin: "18px 0 6px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "20.5px", fontWeight: "700", lineHeight: "1.15", letterSpacing: "-.02em", color: "#0a1020" }}>
                  Be ready for what’s next.
                </h3>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.55", color: "#475066" }}>
                  Create adaptable infrastructure that supports your business as its needs evolve.
                </p>
              </li>
            </ol>
          </div>
        </section>
      </div>
      <FooterWithCta />
    </>
  );
}
