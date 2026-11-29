import Link from "next/link";
import { Logo } from "@/components/branding/logo";
import { siteConfig } from "@/config/site";
import { whatsappUrl, defaultWhatsappMessage } from "@/lib/whatsapp";

export function Footer() {
  const groups = [
    { title: "Explore", links: [["Home","/"],["About","/about"],["Services","/services"],["Detailing Packages","/packages"],["How It Works","/how-it-works"]] },
    { title: "Vehicle Services", links: [["Car Detailing","/services/car-detailing"],["Motorcycle Detailing","/services/motorcycle-detailing"],["RV Detailing","/services/rv-detailing"],["Boat Detailing","/services/boat-detailing"],["Semi-Truck Detailing","/services/semi-truck-detailing"]] },
    { title: "Company", links: [["Get a Quote","/get-a-quote"],["Service Areas","/service-areas"],["Contact","/contact"],["Become a Partner","/become-a-partner"],["Privacy Policy","/privacy-policy"],["Terms and Conditions","/terms-and-conditions"]] }
  ];

  return (
    <footer className="dark-section mt-auto bg-[#0C2D45] pb-24 text-[#CBD5E1] md:pb-0">
      <div className="max-shell py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.25fr_.8fr_1fr_1fr]">
          <div>
            <div className="w-fit"><Logo dark/></div>
            <p className="mt-5 max-w-xs text-[15px] leading-7 text-[#CBD5E1]">{siteConfig.description}</p>
            <div className="mt-5 grid gap-2 text-sm"><a href={`tel:${siteConfig.phone}`} className="font-bold text-white">{siteConfig.formattedPhone}</a><a href={whatsappUrl(defaultWhatsappMessage())} target="_blank" rel="noopener noreferrer" className="font-bold text-[#75E2A7]">WhatsApp</a></div>
          </div>
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="mb-4 text-[16px] font-bold text-white">{group.title}</h2>
              <div className="grid gap-3">
                {group.links.map(([label, href]) => href.startsWith("http") || href.startsWith("tel") ? (
                  <a key={label} href={href} className="text-[15px] text-[#CBD5E1] hover:text-[#39D3E0]">{label}</a>
                ) : (
                  <Link key={label} href={href} className="text-[15px] text-[#CBD5E1] hover:text-[#39D3E0]">{label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#345267] pt-6 text-[13px] text-[#CBD5E1] sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Independent provider connections — not a confirmed booking.</p>
        </div>
      </div>
    </footer>
  );
}
