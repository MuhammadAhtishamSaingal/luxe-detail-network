export const siteConfig = {
  name: "Luxe Detail Network",
  shortName: "Luxe Detail",
  initials: "LD",
  tagline: "Premium Detailing. Trusted Local Professionals.",
  description: "We help vehicle owners connect with independent local detailing professionals across the United States.",
  phone: "+18326505060",
  formattedPhone: "+1 (832) 650-5060",
  whatsappNumber: "18326505060",
  whatsappUrl: "https://wa.me/18326505060",
  contactEmail: "",
  websiteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  logoPath: "/logo/luxe-detail-network.svg",
  socialLinks: { instagram: "", facebook: "", youtube: "" },
  defaultTitle: "Premium Detailing | Luxe Detail Network",
  defaultDescription: "Request a custom quote for professional detailing and connect with independent local detailing providers.",
  locations: [
    { city: "Houston", state: "Texas", stateCode: "TX", slug: "houston", active: true },
    { city: "Las Vegas", state: "Nevada", stateCode: "NV", slug: "las-vegas", active: true }
  ],
};
export type SiteConfig = typeof siteConfig;
