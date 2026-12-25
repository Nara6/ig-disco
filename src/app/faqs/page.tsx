/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Metadata } from "next";
import FooterWithCta from "@/components/v3/FooterWithCta";

// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export const metadata: Metadata = {
  title: "Questions | IGDISCO",
  description: "Seven things people ask us before we start.",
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
              Questions
            </p>
            <h1 style={{ margin: "0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(35px, 3.71vw, 53.5px)", fontWeight: "700", lineHeight: "1", letterSpacing: "-.04em", textWrap: "balance" }}>
              Good questions.
              <br />
              Straight
              {" "}
              <span style={{ color: "#7fdcff" }}>
                answers.
              </span>
            </h1>
            <div style={{ marginTop: "clamp(32px, 3.68vw, 54px)", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "26px 38px" }}>
              <p style={{ margin: "0", maxWidth: "464px", fontSize: "clamp(17.5px, 1.48vw, 19.5px)", lineHeight: "1.5", color: "#e6eefb" }}>
                Seven things people ask us before we start. If yours isn’t here, ask us directly.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "13px 22px" }}>
                <Link href="/consultation" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", boxSizing: "border-box", padding: "0 24px", borderRadius: "4px", background: "#ffffff", color: "#0C51A3", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: "700" }}>
                  Ask us anything
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0C51A3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section style={{ background: "#ffffff" }}>
          <div style={{ maxWidth: "1264px", margin: "0 auto", boxSizing: "border-box", paddingLeft: "clamp(16px, 3.6vw, 51px)", paddingRight: "clamp(16px, 3.6vw, 51px)", paddingTop: "clamp(51px, 5.92vw, 86px)", paddingBottom: "clamp(51px, 5.92vw, 86px)" }}>
            <div style={{ maxWidth: "768px", borderTop: "2px solid #0a1020" }}>
              <details open style={{ borderBottom: "1px solid #d9dee8" }}>
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "13px", padding: "21px 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(18.5px, 1.59vw, 21.5px)", fontWeight: "700", letterSpacing: "-.015em", color: "#0a1020" }}>
                  <span style={{ display: "flex", gap: "18px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", paddingTop: ".28em", fontSize: "16px", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
                      01
                    </span>
                    Which cloud platforms do you work with?
                  </span>
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a1020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M5 12h14" />
                    <path d="M12 5v14" />
                  </svg>
                </summary>
                <p style={{ margin: "0", padding: "0 0 22px 35px", maxWidth: "560px", fontSize: "17px", lineHeight: "1.65", color: "#475066" }}>
                  We work across AWS, Microsoft Azure, and Huawei Cloud, including hybrid and multi-cloud environments, and our engineers hold certifications on all three. That covers compute, storage, and security on each, plus high availability, auto-scaling, and cost optimization.
                </p>
              </details>
              <details style={{ borderBottom: "1px solid #d9dee8" }}>
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "13px", padding: "21px 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(18.5px, 1.59vw, 21.5px)", fontWeight: "700", letterSpacing: "-.015em", color: "#0a1020" }}>
                  <span style={{ display: "flex", gap: "18px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", paddingTop: ".28em", fontSize: "16px", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
                      02
                    </span>
                    Do you manage Kubernetes clusters?
                  </span>
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a1020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M5 12h14" />
                    <path d="M12 5v14" />
                  </svg>
                </summary>
                <p style={{ margin: "0", padding: "0 0 22px 35px", maxWidth: "560px", fontSize: "17px", lineHeight: "1.65", color: "#475066" }}>
                  Yes. We provide complete setup, autoscaling, ingress management, security updates, and active troubleshooting for AWS EKS, Google Cloud GKE, Azure AKS, and self-hosted on-prem clusters.
                </p>
              </details>
              <details style={{ borderBottom: "1px solid #d9dee8" }}>
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "13px", padding: "21px 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(18.5px, 1.59vw, 21.5px)", fontWeight: "700", letterSpacing: "-.015em", color: "#0a1020" }}>
                  <span style={{ display: "flex", gap: "18px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", paddingTop: ".28em", fontSize: "16px", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
                      03
                    </span>
                    Can you work with our existing engineering team?
                  </span>
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a1020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M5 12h14" />
                    <path d="M12 5v14" />
                  </svg>
                </summary>
                <p style={{ margin: "0", padding: "0 0 22px 35px", maxWidth: "560px", fontSize: "17px", lineHeight: "1.65", color: "#475066" }}>
                  Absolutely. We integrate smoothly with your dev cycles, Git repositories, and Slack/Teams channels. We augment your team so they can focus on shipping features without managing midnight outages.
                </p>
              </details>
              <details style={{ borderBottom: "1px solid #d9dee8" }}>
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "13px", padding: "21px 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(18.5px, 1.59vw, 21.5px)", fontWeight: "700", letterSpacing: "-.015em", color: "#0a1020" }}>
                  <span style={{ display: "flex", gap: "18px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", paddingTop: ".28em", fontSize: "16px", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
                      04
                    </span>
                    How long does a migration project take?
                  </span>
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a1020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M5 12h14" />
                    <path d="M12 5v14" />
                  </svg>
                </summary>
                <p style={{ margin: "0", padding: "0 0 22px 35px", maxWidth: "560px", fontSize: "17px", lineHeight: "1.65", color: "#475066" }}>
                  Migration timelines vary by workload complexity, but typical foundational migrations take between 3 to 8 weeks with phased canary cutovers to ensure zero business downtime.
                </p>
              </details>
              <details style={{ borderBottom: "1px solid #d9dee8" }}>
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "13px", padding: "21px 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(18.5px, 1.59vw, 21.5px)", fontWeight: "700", letterSpacing: "-.015em", color: "#0a1020" }}>
                  <span style={{ display: "flex", gap: "18px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", paddingTop: ".28em", fontSize: "16px", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
                      05
                    </span>
                    Do you provide ongoing support?
                  </span>
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a1020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M5 12h14" />
                    <path d="M12 5v14" />
                  </svg>
                </summary>
                <p style={{ margin: "0", padding: "0 0 22px 35px", maxWidth: "560px", fontSize: "17px", lineHeight: "1.65", color: "#475066" }}>
                  Yes, our core offering includes 24/7/365 active monitoring, incident response SLAs under 15 minutes, automated health checks, and continuous FinOps cost optimization.
                </p>
              </details>
              <details style={{ borderBottom: "1px solid #d9dee8" }}>
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "13px", padding: "21px 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(18.5px, 1.59vw, 21.5px)", fontWeight: "700", letterSpacing: "-.015em", color: "#0a1020" }}>
                  <span style={{ display: "flex", gap: "18px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", paddingTop: ".28em", fontSize: "16px", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
                      06
                    </span>
                    Can you train our team on DevOps practices?
                  </span>
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a1020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M5 12h14" />
                    <path d="M12 5v14" />
                  </svg>
                </summary>
                <p style={{ margin: "0", padding: "0 0 22px 35px", maxWidth: "560px", fontSize: "17px", lineHeight: "1.65", color: "#475066" }}>
                  We conduct customized workshops on IaC (Terraform), CI/CD pipelines, container security, and modern GitOps workflows so your engineers level up seamlessly.
                </p>
              </details>
              <details style={{ borderBottom: "1px solid #d9dee8" }}>
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "13px", padding: "21px 0", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "clamp(18.5px, 1.59vw, 21.5px)", fontWeight: "700", letterSpacing: "-.015em", color: "#0a1020" }}>
                  <span style={{ display: "flex", gap: "18px" }}>
                    <span aria-hidden="true" style={{ flexShrink: "0", paddingTop: ".28em", fontSize: "16px", color: "#0C51A3", fontVariantNumeric: "tabular-nums" }}>
                      07
                    </span>
                    Can you help with security requirements?
                  </span>
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a1020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: "0" }}>
                    <path d="M5 12h14" />
                    <path d="M12 5v14" />
                  </svg>
                </summary>
                <p style={{ margin: "0", padding: "0 0 22px 35px", maxWidth: "560px", fontSize: "17px", lineHeight: "1.65", color: "#475066" }}>
                  We support SOC2 Type II, ISO 27001, HIPAA, and GDPR compliance pipelines, integrating automated SAST/DAST container scans and strict secrets management into every build.
                </p>
              </details>
            </div>
          </div>
        </section>
      </div>
      <FooterWithCta />
    </>
  );
}
