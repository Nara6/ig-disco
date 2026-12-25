// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export default function Faq() {
  return (
    <>
    <section id="faqs" style={{ background: "#ffffff" }}>
      <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "32px 51px" }}>
        <div style={{ flex: "1 1 288px", minWidth: "0" }}>
          <p style={{ margin: "0 0 16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: "700", color: "#0C51A3" }}>
            <span aria-hidden="true" style={{ width: "7px", height: "7px", background: "currentColor", flexShrink: "0" }}></span>
            Questions
          </p>
          <h2 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(29px, 2.6vw, 36.5px)", fontWeight: "700", lineHeight: "1.04", letterSpacing: "-.03em", color: "#0a1020", textWrap: "balance" }}>
            Good questions. Straight
            {" "}
            <span style={{ color: "#0C51A3" }}>
              answers.
            </span>
          </h2>
        </div>
        <div style={{ flex: "1.45 1 352px", minWidth: "0" }}>
          <div style={{ borderTop: "2px solid #0a1020" }}>
            <details style={{ borderBottom: "1px solid #d9dee8" }}>
              <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "13px", padding: "19px 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18.5px", fontWeight: "700", letterSpacing: "-.01em", color: "#0a1020" }}>
                Which cloud platforms do you work with?
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0a1020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 0 19px", maxWidth: "496px", fontSize: "16.5px", lineHeight: "1.65", color: "#475066" }}>
                We work across AWS, Microsoft Azure, and Huawei Cloud, including hybrid and multi-cloud environments, and our engineers hold certifications on all three.
              </p>
            </details>
            <details style={{ borderBottom: "1px solid #d9dee8" }}>
              <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "13px", padding: "19px 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18.5px", fontWeight: "700", letterSpacing: "-.01em", color: "#0a1020" }}>
                Can you work with our existing engineering team?
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0a1020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 0 19px", maxWidth: "496px", fontSize: "16.5px", lineHeight: "1.65", color: "#475066" }}>
                Absolutely. We integrate smoothly with your dev cycles, Git repositories, and Slack/Teams channels. We augment your team so they can focus on shipping features without managing midnight outages.
              </p>
            </details>
            <details style={{ borderBottom: "1px solid #d9dee8" }}>
              <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "13px", padding: "19px 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18.5px", fontWeight: "700", letterSpacing: "-.01em", color: "#0a1020" }}>
                How long does a migration project take?
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0a1020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 0 19px", maxWidth: "496px", fontSize: "16.5px", lineHeight: "1.65", color: "#475066" }}>
                Migration timelines vary by workload complexity, but typical foundational migrations take between 3 to 8 weeks with phased canary cutovers to ensure zero business downtime.
              </p>
            </details>
            <details style={{ borderBottom: "1px solid #d9dee8" }}>
              <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "13px", padding: "19px 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "18.5px", fontWeight: "700", letterSpacing: "-.01em", color: "#0a1020" }}>
                Do you provide ongoing support?
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0a1020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
              </summary>
              <p style={{ margin: "0", padding: "0 0 19px", maxWidth: "496px", fontSize: "16.5px", lineHeight: "1.65", color: "#475066" }}>
                Yes, our core offering includes 24/7/365 active monitoring, incident response SLAs under 15 minutes, automated health checks, and continuous FinOps cost optimization.
              </p>
            </details>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
