/* eslint-disable @next/next/no-img-element */

// Built from the approved version 3 design. Styles are inline on purpose so each page matches the design exactly.
export default function Experts() {
  return (
    <>
    <section id="experts" style={{ background: "#ffffff" }}>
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
          <div style={{ borderTop: "2px solid #0a1020" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "13px 22px", padding: "21px 0", borderBottom: "1px solid #d9dee8" }}>
              <div style={{ flex: "1 1 240px", minWidth: "0" }}>
                <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "20.5px", fontWeight: "700", letterSpacing: "-.02em", color: "#0a1020" }}>
                  Cloud specialists
                </h3>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.5", color: "#475066" }}>
                  Plan migrations, design for high availability, and keep cloud spend under control.
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <img src="/assets/v3/sap.png" alt="AWS Certified Solutions Architect – Professional" style={{ width: "46px", height: "46px", objectFit: "contain", display: "block" }} />
                <img src="/assets/v3/hw.png" alt="Huawei Cloud HCIA-Cloud Service" style={{ width: "46px", height: "46px", objectFit: "contain", display: "block" }} />
                <img src="/assets/v3/az.png" alt="Microsoft Certified: Azure Fundamentals" style={{ width: "46px", height: "46px", objectFit: "contain", display: "block" }} />
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "13px 22px", padding: "21px 0", borderBottom: "1px solid #d9dee8" }}>
              <div style={{ flex: "1 1 240px", minWidth: "0" }}>
                <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "20.5px", fontWeight: "700", letterSpacing: "-.02em", color: "#0a1020" }}>
                  DevOps engineers
                </h3>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.5", color: "#475066" }}>
                  Build the pipelines, run the Kubernetes clusters, and automate the releases.
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <img src="/assets/v3/ops.png" alt="AWS Certified CloudOps Engineer – Associate" style={{ width: "46px", height: "46px", objectFit: "contain", display: "block" }} />
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "13px 22px", padding: "21px 0", borderBottom: "1px solid #d9dee8" }}>
              <div style={{ flex: "1 1 240px", minWidth: "0" }}>
                <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "20.5px", fontWeight: "700", letterSpacing: "-.02em", color: "#0a1020" }}>
                  Security specialists
                </h3>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.5", color: "#475066" }}>
                  Put scanning, access control, and compliance checks into everyday work.
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <img src="/assets/v3/sec.png" alt="AWS Certified Security – Specialty" style={{ width: "46px", height: "46px", objectFit: "contain", display: "block" }} />
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "13px 22px", padding: "21px 0", borderBottom: "1px solid #d9dee8" }}>
              <div style={{ flex: "1 1 240px", minWidth: "0" }}>
                <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-space-grotesk), 'Space Grotesk', sans-serif", fontSize: "20.5px", fontWeight: "700", letterSpacing: "-.02em", color: "#0a1020" }}>
                  Infrastructure specialists
                </h3>
                <p style={{ margin: "0", fontSize: "16.5px", lineHeight: "1.5", color: "#475066" }}>
                  Look after the networks, servers, and monitoring everything else depends on.
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <img src="/assets/v3/net.png" alt="AWS Certified Advanced Networking – Specialty" style={{ width: "46px", height: "46px", objectFit: "contain", display: "block" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
