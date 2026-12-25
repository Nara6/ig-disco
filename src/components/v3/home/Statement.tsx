// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export default function Statement() {
  return (
    <>
    <section style={{ background: "#0a1020", color: "#ffffff" }}>
      <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)" }}>
        <p style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(32px, 3.16vw, 46px)", fontWeight: "700", lineHeight: "1.02", letterSpacing: "-.04em" }}>
          You focus on life.
          <br />
          We focus on
          {" "}
          <span style={{ color: "#7fdcff" }}>
            your systems.
          </span>
        </p>
        <ul style={{ listStyle: "none", margin: "clamp(38px, 4.8vw, 70px) 0 0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 160px), 1fr))", gap: "26px 26px" }}>
          <li style={{ borderTop: "1px solid #3a4460", paddingTop: "14px" }}>
            <span style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(45px, 3.13vw, 45px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", fontVariantNumeric: "tabular-nums" }}>
              16
            </span>
            <span style={{ display: "block", marginTop: "6px", fontSize: "16.5px", fontWeight: "600", color: "#b9c4dc" }}>
              cloud certifications
            </span>
          </li>
          <li style={{ borderTop: "1px solid #3a4460", paddingTop: "14px" }}>
            <span style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(45px, 3.13vw, 45px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", fontVariantNumeric: "tabular-nums" }}>
              14
            </span>
            <span style={{ display: "block", marginTop: "6px", fontSize: "16.5px", fontWeight: "600", color: "#b9c4dc" }}>
              services
            </span>
          </li>
          <li style={{ borderTop: "1px solid #3a4460", paddingTop: "14px" }}>
            <span style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(45px, 3.13vw, 45px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", fontVariantNumeric: "tabular-nums" }}>
              5
            </span>
            <span style={{ display: "block", marginTop: "6px", fontSize: "16.5px", fontWeight: "600", color: "#b9c4dc" }}>
              disciplines
            </span>
          </li>
          <li style={{ borderTop: "1px solid #3a4460", paddingTop: "14px" }}>
            <span style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(45px, 3.13vw, 45px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", fontVariantNumeric: "tabular-nums" }}>
              3
            </span>
            <span style={{ display: "block", marginTop: "6px", fontSize: "16.5px", fontWeight: "600", color: "#b9c4dc" }}>
              products of our own
            </span>
          </li>
        </ul>
      </div>
    </section>
    </>
  );
}
