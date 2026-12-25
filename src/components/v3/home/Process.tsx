// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export default function Process() {
  return (
    <>
    <section id="approach" style={{ background: "#f3f6fb" }}>
      <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)" }}>
        <p style={{ margin: "0 0 16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: "700", color: "#0C51A3" }}>
          <span aria-hidden="true" style={{ width: "7px", height: "7px", background: "currentColor", flexShrink: "0" }}></span>
          How we work
        </p>
        <h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(29px, 2.6vw, 36.5px)", fontWeight: "700", lineHeight: "1.04", letterSpacing: "-.03em", color: "#0a1020", textWrap: "balance" }}>
          A clear
          {" "}
          <span style={{ color: "#0C51A3" }}>
            process.
          </span>
        </h2>
        <ol style={{ listStyle: "none", margin: "clamp(32px, 4vw, 58px) 0 0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 176px), 1fr))", gap: "32px 26px" }}>
          <li style={{ borderTop: "2px solid #0a1020", paddingTop: "14px" }}>
            <span style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(40px, 2.84vw, 40px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
              01
            </span>
            <h3 style={{ margin: "18px 0 6px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "20px", fontWeight: "700", letterSpacing: "-.02em", color: "#0a1020" }}>
              {"Listen & assess"}
            </h3>
            <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.5", color: "#475066" }}>
              A shared understanding
            </p>
          </li>
          <li style={{ borderTop: "2px solid #0a1020", paddingTop: "14px" }}>
            <span style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(40px, 2.84vw, 40px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
              02
            </span>
            <h3 style={{ margin: "18px 0 6px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "20px", fontWeight: "700", letterSpacing: "-.02em", color: "#0a1020" }}>
              Map the way forward
            </h3>
            <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.5", color: "#475066" }}>
              A clear roadmap
            </p>
          </li>
          <li style={{ borderTop: "2px solid #0a1020", paddingTop: "14px" }}>
            <span style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(40px, 2.84vw, 40px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
              03
            </span>
            <h3 style={{ margin: "18px 0 6px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "20px", fontWeight: "700", letterSpacing: "-.02em", color: "#0a1020" }}>
              {"Build & implement"}
            </h3>
            <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.5", color: "#475066" }}>
              Systems that work for you
            </p>
          </li>
          <li style={{ borderTop: "2px solid #0a1020", paddingTop: "14px" }}>
            <span style={{ display: "block", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(40px, 2.84vw, 40px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
              04
            </span>
            <h3 style={{ margin: "18px 0 6px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "20px", fontWeight: "700", letterSpacing: "-.02em", color: "#0a1020" }}>
              {"Support & evolve"}
            </h3>
            <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.5", color: "#475066" }}>
              A long-term partnership
            </p>
          </li>
        </ol>
      </div>
    </section>
    </>
  );
}
