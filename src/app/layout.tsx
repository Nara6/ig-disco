import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./material-symbols.css";
import "./v3.css";
import { Providers } from "@/components/layout/Providers";
import Header from "@/components/v3/Header";
import ChatWidget from "@/components/v3/ChatWidget";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "IGDISCO | Enjoy the night. We’ve got IT.",
  description:
    "DevOps, Infrastructure, Security, Cloud, and Operations. IGDISCO keeps the technical side in rhythm so you can focus on what matters.",
  keywords: [
    "DevOps",
    "DevSecOps",
    "Software Delivery",
    "Cloud Computing",
    "Cloud Migration",
    "Automation",
    "CI/CD",
    "Infrastructure as Code",
    "Kubernetes",
    "Terraform",
    "Ansible",
    "Monitoring and Logging",
    "Infrastructure Monitoring",
    "Managed IT Services",
    "AWS",
    "Microsoft Azure",
    "Huawei Cloud",
  ],
  authors: [{ name: "IGDISCO" }],
  metadataBase: new URL("https://igdisco.com"), // Replace with actual domain when deployed
  openGraph: {
    title: "IGDISCO | Enjoy the night. We’ve got IT.",
    description:
      "DevOps, cloud, Kubernetes, security, and 24/7 infrastructure operations from one connected team.",
    url: "https://igdisco.com",
    siteName: "IGDISCO",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IGDISCO | Enjoy the night. We’ve got IT.",
    description:
      "DevOps, cloud, Kubernetes, security, and 24/7 infrastructure operations from one connected team.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth overflow-x-hidden">
      <body className={`${plusJakarta.variable} ${spaceGrotesk.variable} font-body text-slate-800 min-h-screen relative overflow-x-hidden`}>
        <Providers>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <div className="relative flex flex-col min-h-screen">
            <Header />
            <main id="main-content" className="flex-1 flex flex-col">
              {children}
            </main>
          </div>
          {/* The chat helper needs a Gemini API key on the server. On the live site it stays
              hidden without one; while developing it always shows, so it can be seen and styled. */}
          {process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.NODE_ENV !== "production" ? <ChatWidget /> : null}
        </Providers>
      </body>
    </html>
  );
}
