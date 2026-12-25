/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import ContactForm from "@/components/v3/ContactForm";
import Footer from "@/components/v3/Footer";

// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export const metadata: Metadata = {
  title: "Consultation | IGDISCO",
  description: "Tell us where you are and where you want to go.",
};

export default function Page() {
  return (
    <>
      <div className="v3">
        <section id="consultation" style={{ position: "relative", overflow: "hidden", background: "#0C51A3", color: "#ffffff" }}>
          <img src="/assets/v3/logow.png" alt="" aria-hidden="true" style={{ position: "absolute", left: "-8%", bottom: "-168px", width: "min(560px, 110vw)", height: "auto", opacity: ".08", pointerEvents: "none" }} />
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(38px, 4.8vw, 70px)", paddingBottom: "clamp(51px, 5.92vw, 86px)", position: "relative", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "38px 51px" }}>
            <div style={{ flex: "1 1 320px", minWidth: "0" }}>
              <h1 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(29px, 2.6vw, 36.5px)", fontWeight: "700", lineHeight: "1.04", letterSpacing: "-.03em", color: "#ffffff", textWrap: "balance" }}>
                Keep your business in rhythm.
                <br />
                Let’s talk
                {" "}
                <span style={{ display: "inline-block", background: "#ffffff", color: "#0C51A3", padding: ".02em .13em .07em", lineHeight: "1" }}>
                  IT.
                </span>
              </h1>
              <p style={{ margin: "24px 0 0", maxWidth: "368px", fontSize: "18px", lineHeight: "1.55", color: "#e6eefb" }}>
                Tell us where you are and where you want to go. We’ll work out the next step together.
              </p>
            </div>
            <div style={{ flex: "1 1 336px", minWidth: "0", boxSizing: "border-box", background: "#ffffff", borderRadius: "4px", padding: "clamp(19px, 2.56vw, 35px)", color: "#0a1020" }}>
              <h2 style={{ margin: "0 0 19px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "21.5px", fontWeight: "700", letterSpacing: "-.02em" }}>
                Let’s hear what you’re building.
              </h2>
              <ContactForm />
            </div>
          </div>
        </section>
        <section style={{ background: "#ffffff" }}>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)" }}>
            <p style={{ margin: "0 0 16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: "700", color: "#0C51A3" }}>
              <span aria-hidden="true" style={{ width: "7px", height: "7px", background: "currentColor", flexShrink: "0" }}></span>
              What happens next
            </p>
            <ol style={{ listStyle: "none", margin: "10px 0 0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 208px), 1fr))", gap: "32px 26px" }}>
              <li style={{ borderTop: "2px solid #0a1020", paddingTop: "14px" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(40px, 2.84vw, 40px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", color: "#0C51A3" }}>
                  01
                </span>
                <h2 style={{ margin: "18px 0 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "21px", fontWeight: "700", lineHeight: "1.15", letterSpacing: "-.02em", color: "#0a1020" }}>
                  A conversation with our engineers
                </h2>
              </li>
              <li style={{ borderTop: "2px solid #0a1020", paddingTop: "14px" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(40px, 2.84vw, 40px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", color: "#0C51A3" }}>
                  02
                </span>
                <h2 style={{ margin: "18px 0 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "21px", fontWeight: "700", lineHeight: "1.15", letterSpacing: "-.02em", color: "#0a1020" }}>
                  Advice grounded in your business
                </h2>
              </li>
              <li style={{ borderTop: "2px solid #0a1020", paddingTop: "14px" }}>
                <span aria-hidden="true" style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(40px, 2.84vw, 40px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", color: "#0C51A3" }}>
                  03
                </span>
                <h2 style={{ margin: "18px 0 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "21px", fontWeight: "700", lineHeight: "1.15", letterSpacing: "-.02em", color: "#0a1020" }}>
                  A clear path forward
                </h2>
              </li>
            </ol>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
