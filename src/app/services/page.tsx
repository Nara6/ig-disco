import { redirect } from "next/navigation";

export const metadata = {
  title: "Services | IGDISCO",
  description: "IGDISCO services across DevOps, Infrastructure, Security, Cloud and Operations.",
};

// The services list lives on the home page.
export default function ServicesPage() {
  redirect("/#catalog");
}
