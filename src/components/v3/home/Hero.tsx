/* eslint-disable @next/next/no-img-element */

// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export default function Hero() {
  return (
    <>
    <section id="top" style={{ position: "relative", overflow: "hidden", background: "#0C51A3", color: "#ffffff" }}>
      <img src="/assets/v3/logow.png" alt="" aria-hidden="true" style={{ position: "absolute", right: "-9%", bottom: "-136px", width: "min(624px, 120vw)", height: "auto", opacity: ".1", pointerEvents: "none" }} />
      <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", position: "relative", paddingTop: "clamp(32px, 4vw, 58px)", paddingBottom: "clamp(45px, 4.8vw, 70px)" }}>
        <p style={{ margin: "0 0 clamp(16px, 1.92vw, 26px)", fontSize: "16.5px", fontWeight: "600", color: "#e6eefb" }}>
          {"Professional & managed IT services"}
        </p>
        <h1 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(35px, 4.16vw, 60px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em" }}>
          Enjoy the night.
          <br />
          We’ve got
          {" "}
          <span style={{ display: "inline-block", background: "#ffffff", color: "#0C51A3", padding: ".02em .13em .07em", lineHeight: "1" }}>
            IT.
          </span>
        </h1>
        <div style={{ marginTop: "clamp(32px, 3.68vw, 54px)", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "26px 38px" }}>
          <p style={{ margin: "0", maxWidth: "448px", fontSize: "clamp(17.5px, 1.46vw, 20px)", lineHeight: "1.5", color: "#e6eefb" }}>
            We run your
            {" "}
            <strong style={{ fontWeight: "700", color: "#ffffff", textDecoration: "underline", textDecorationColor: "#7fdcff", textDecorationThickness: "3px", textUnderlineOffset: "6px" }}>
              security
            </strong>
            ,
            {" "}
            <strong style={{ fontWeight: "700", color: "#ffffff", textDecoration: "underline", textDecorationColor: "#7fdcff", textDecorationThickness: "3px", textUnderlineOffset: "6px" }}>
              cloud
            </strong>
            {" "}
            and
            {" "}
            <strong style={{ fontWeight: "700", color: "#ffffff", textDecoration: "underline", textDecorationColor: "#7fdcff", textDecorationThickness: "3px", textUnderlineOffset: "6px" }}>
              infrastructure
            </strong>
            , so you can switch off.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "13px 22px" }}>
            <a href="#consultation" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", boxSizing: "border-box", padding: "0 24px", borderRadius: "4px", background: "#ffffff", color: "#0C51A3", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700" }}>
              Let’s talk
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0C51A3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
            <a href="#catalog" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700", color: "#ffffff", textDecoration: "underline", textDecorationThickness: "2px", textUnderlineOffset: "7px" }}>
              See what we do
            </a>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
