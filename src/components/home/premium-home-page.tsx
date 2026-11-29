"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Bike, Building2, Car, Check, ChevronDown, MapPin, MessageCircle, Phone, Sailboat, Truck } from "lucide-react";
import { vehicleCategories, packages as allPackages, vehicleSubtypes } from "@/config/services";
import { siteConfig } from "@/config/site";
import { whatsappUrl, defaultWhatsappMessage } from "@/lib/whatsapp";

const heroImage = "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2200&q=88";

export function PremiumHomePage() {
  const [category, setCategory] = useState("cars");
  const [zip, setZip] = useState("");
  const [subtype, setSubtype] = useState("");
  const [openPackage, setOpenPackage] = useState("");
  const [showAllPackages, setShowAllPackages] = useState(false);

  const selected = vehicleCategories.find((item) => item.id === category)!;
  const packages = allPackages.filter((item) => item.category === category).filter((item) => !subtype || item.subtypes.includes(subtype));

  const selectCategory = (id: string) => {
    setCategory(id);
    setSubtype("");
    setOpenPackage("");
    setShowAllPackages(false);
    setTimeout(() => document.getElementById("detailing-packages")?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
  };

  return (
    <main>
      <section className="dark-section relative min-h-[620px] overflow-hidden bg-[#0C2D45] md:min-h-[640px]">
        <Image src={heroImage} alt="Premium luxury automobile prepared for professional detailing" fill priority sizes="100vw" className="object-cover object-[58%_center] md:object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,20,32,.92)_0%,rgba(5,20,32,.78)_30%,rgba(5,20,32,.35)_65%,rgba(5,20,32,.08)_100%)]" />
        <div className="relative z-10 max-shell flex min-h-[620px] items-center py-14 md:min-h-[640px]">
          <div className="max-w-[610px] text-white">
            <p className="text-[11px] font-extrabold uppercase tracking-[.22em] text-[#67DAE7]">Premium mobile detailing connections</p>
            <h1 className="mt-5 text-[43px] font-extrabold leading-[1.03] tracking-[-.04em] text-white sm:text-[58px] lg:text-[66px]">
              Expert Mobile<br/><span className="text-[#39D3E0]">Detailing Delivered.</span>
            </h1>
            <p className="mt-5 max-w-[560px] text-[16px] leading-7 text-[#E2E8F0] sm:text-[18px]">
              Discover professional mobile detailing options for your car, RV, boat, motorcycle, or truck. Connect with independent local detailing providers near you.
            </p>
            <form action="/get-a-quote" className="mt-7 flex max-w-[560px] flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <MapPin className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-[#64748B]" size={18}/>
                <input name="zip" required pattern="[0-9]{5}" value={zip} onChange={(event) => setZip(event.target.value)} aria-label="ZIP code" placeholder="Enter ZIP Code" className="h-[54px] w-full border-0 bg-white pl-11 pr-4 text-[15px] text-[#102638] outline-none focus:ring-4 focus:ring-[#00BCD4]/30"/>
              </div>
              <button type="submit" className="btn-primary h-[54px] px-7">Get a Free Quote</button>
            </form>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a href={`tel:${siteConfig.phone}`} className="btn-ghost h-[44px]"><Phone size={16}/>Call Now</a>
              <a href={whatsappUrl(defaultWhatsappMessage())} target="_blank" rel="noopener noreferrer" className="inline-flex h-[44px] items-center gap-2 px-2 text-sm font-bold text-white"><MessageCircle size={17} className="text-[#75E2A7]"/>Chat on WhatsApp</a>
            </div>
            <p className="mt-4 text-[12px] text-[#CBD5E1]">Service availability depends on location and local provider coverage.</p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#DCE7ED] bg-white py-8">
        <div className="max-shell">
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-[25px] font-extrabold tracking-[-.025em] sm:text-[32px]">Detailing Solutions for <span className="text-[#009EAD]">Every Need.</span></h2>
            <Link href="/services" className="hidden items-center gap-1 text-sm font-bold text-[#009EAD] sm:flex">Explore services <ArrowRight size={15}/></Link>
          </div>
          <div className="mt-6 flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible">
            {vehicleCategories.map((item, index) => {
              const Icon = [Car, Bike, Building2, Sailboat, Truck][index];
              return (
                <button key={item.id} type="button" onClick={() => selectCategory(item.id)} aria-pressed={category === item.id} className={`category-card group min-w-[220px] text-left lg:min-w-0 ${category === item.id ? "active" : ""}`}>
                  <div className="relative h-[98px] overflow-hidden bg-[#F5F9FC]">
                    <Image src={item.image} alt="" fill sizes="(max-width:1024px) 220px, 20vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"/>
                    <div className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#009EAD] shadow-sm"><Icon size={16}/></div>
                  </div>
                  <div className="px-4 py-3"><h3 className="text-[13px] font-extrabold leading-5">{item.name}</h3></div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-secondary py-12">
        <div className="max-shell">
          <div className="flex items-end justify-between gap-6">
            <div><p className="section-label">Premium Vehicle Care</p><h2 className="section-title">Exceptional Detailing for Every Vehicle.</h2><p className="mt-3 max-w-xl text-sm leading-7 text-[#64748B]">Explore professional detailing inspiration across luxury cars, SUVs, trucks, RVs and marine vehicles.</p></div>
          </div>
          <div className="mt-7 flex snap-x gap-3 overflow-x-auto pb-3">
            {[
              ["Luxury car detailing", "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=82"],
              ["SUV exterior care", "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=82"],
              ["Professional pickup detailing", "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=82"],
              ["RV detailing", "https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?auto=format&fit=crop&w=900&q=82"],
              ["Motorcycle detailing", "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=82"],
              ["Interior detailing process", "https://images.unsplash.com/photo-1550355191-aa8a80b41353?auto=format&fit=crop&w=900&q=82"]
            ].map(([label, src], index) => (
              <figure key={label} className="relative h-[220px] min-w-[290px] snap-start overflow-hidden rounded-md md:h-[260px] md:min-w-[360px]">
                <Image src={src} alt={label} fill sizes={index < 3 ? "360px" : "300px"} className="object-cover"/>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="detailing-packages" className="scroll-mt-24 bg-white py-[68px]">
        <div className="max-shell">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="section-label">Customized vehicle care</p><h2 className="section-title">Our Detailing Packages.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-[#64748B]">Explore detailing options designed around your vehicle and service requirements.</p></div>
            <Link href="/get-a-quote" className="btn-secondary w-fit">Request a Custom Quote</Link>
          </div>

          <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
            {vehicleSubtypes[category as keyof typeof vehicleSubtypes].map((item) => (
              <button key={item} type="button" onClick={() => setSubtype(subtype === item ? "" : item)} className={`h-9 shrink-0 rounded-full border px-4 text-xs font-bold transition ${subtype === item ? "border-[#009EAD] bg-[#009EAD] text-white" : "border-[#DCE7ED] bg-white text-[#475569] hover:border-[#009EAD]"}`}>{item}</button>
            ))}
          </div>

          <div className="mt-5 grid gap-4">
            {(packages.length ? packages : allPackages.filter((item) => item.category === category)).slice(0, showAllPackages ? undefined : 6).map((item, index) => (
              <article key={item.id} className={`package-card grid md:grid-cols-[270px_1fr] ${index === 0 ? "featured" : ""}`}>
                <div className="border-b border-[#DCE7ED] p-6 md:border-b-0 md:border-r">
                  {index === 0 && <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[.16em] text-[#009EAD]">Recommended option</p>}
                  <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#64748B]">{selected.shortName}</p>
                  <h3 className="mt-2 text-[21px] font-extrabold leading-6">{item.name}</h3>
                  <p className="mt-4 text-sm font-bold text-[#009EAD]">Request a Custom Quote</p>
                  <Link href={`/get-a-quote?category=${item.category}&package=${item.id}`} className="btn-primary mt-5 w-full">Request a Quote</Link>
                </div>
                <div className="p-6">
                  <p className="max-w-3xl text-sm leading-7 text-[#475569]">{item.description}</p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div><p className="mb-2 text-[11px] font-extrabold uppercase tracking-[.12em] text-[#64748B]">Interior & exterior care</p><ul className="grid gap-2">{item.includes.slice(0, 4).map((feature) => <li key={feature} className="flex items-start gap-2 text-[13px] font-semibold text-[#334155]"><Check size={15} className="mt-0.5 shrink-0 text-[#009EAD]"/> {feature}</li>)}</ul></div>
                    <div className="rounded-md border border-[#E6EFF3] bg-[#F8FBFC] p-4"><p className="text-[11px] font-extrabold uppercase tracking-[.12em] text-[#64748B]">Package details</p><p className="mt-2 text-[13px] leading-6 text-[#475569]">Provider availability and exact inclusions are confirmed after the quote is reviewed.</p></div>
                  </div>
                  <button type="button" aria-expanded={openPackage === item.id} onClick={() => setOpenPackage(openPackage === item.id ? "" : item.id)} className="mt-5 flex w-full items-center justify-between border-t border-[#E6EFF3] pt-4 text-sm font-extrabold text-[#102638]">View Full Details <ChevronDown size={17} className={`transition ${openPackage === item.id ? "rotate-180" : ""}`}/></button>
                  {openPackage === item.id && <p className="mt-3 text-sm leading-7 text-[#64748B]">This package is tailored around your selected vehicle and condition. Final inclusions, timing and provider availability require confirmation with the independent detailing professional.</p>}
                </div>
              </article>
            ))}
          </div>
          {(packages.length ? packages : allPackages.filter((item) => item.category === category)).length > 6 && (
            <div className="mt-5 flex justify-center">
              <button type="button" onClick={() => setShowAllPackages(!showAllPackages)} className="btn-secondary">
                {showAllPackages ? "Show Fewer Packages" : "View All Detailing Packages"}
              </button>
            </div>
          )}
          <Link href={`/packages?category=${category}${subtype ? `&subtype=${encodeURIComponent(subtype)}` : ""}`} className="mx-auto mt-3 flex w-fit text-sm font-bold text-[#007F8C]">Open complete package catalog →</Link>
          <p className="mt-5 text-xs leading-6 text-[#64748B]">Package pricing depends on vehicle size, type, condition, location, and provider availability.</p>
        </div>
      </section>

      <WhyChooseUs />
      <PromotionalBanner />
      <HowItWorks />
      <Locations />
      <PartnerCTA />
      <Faq />
      <FinalCTA />
    </main>
  );
}

function WhyChooseUs() {
  const features = [
    ["Convenient Mobile Detailing Requests","Describe your vehicle and preferred location in one place."],
    ["Multiple Vehicle Types","Find options for cars, RVs, boats, motorcycles and trucks."],
    ["Personalized Detailing Options","Select services around vehicle size and condition."],
    ["Local Provider Connections","Submit requirements for potential independent provider coordination."],
    ["Easy Quote Submission","A straightforward multi-step request form."],
    ["Flexible Service Requirements","Share preferred timing, location and additional needs."],
    ["Direct Customer Support","Call, WhatsApp or contact our team directly."]
  ];
  return <section className="section-ice py-[64px]"><div className="max-shell"><div className="text-center"><p className="section-label">The Luxe approach</p><h2 className="section-title">Why Choose Luxe Detail Network?</h2></div><div className="mt-8 grid divide-y divide-[#CFE1E6] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">{features.map(([title,copy], index) => <div key={title} className="px-5 py-6 text-center sm:odd:border-l-0"><div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#009EAD] text-[#009EAD]"><Check size={17}/></div><h3 className="mt-4 text-[14px] font-extrabold">{title}</h3><p className="mt-2 text-[12px] leading-5 text-[#64748B]">{copy}</p></div>)}</div></div></section>;
}

function PromotionalBanner() {
  return <section className="bg-white py-14"><div className="max-shell overflow-hidden rounded-md bg-[#0C2D45]"><div className="dark-section grid min-h-[330px] lg:grid-cols-[1fr_1.05fr]"><div className="flex flex-col justify-center p-8 sm:p-12"><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#67E8F9]">Premium care, tailored to you</p><h2 className="mt-3 text-[36px] font-extrabold leading-[1.1] text-white">Premium Care for Every Vehicle.</h2><p className="mt-4 max-w-lg text-sm leading-7 text-[#E2E8F0]">From everyday vehicles to luxury cars, RVs, boats, and commercial trucks, discover detailing options that fit your requirements.</p><div className="mt-6 flex flex-wrap gap-3"><Link href="/get-a-quote" className="btn-primary">Get a Free Quote</Link><a href={whatsappUrl(defaultWhatsappMessage())} target="_blank" rel="noopener noreferrer" className="btn-ghost"><MessageCircle size={16}/>Contact on WhatsApp</a></div></div><div className="relative min-h-[260px]"><Image src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=86" alt="Premium vehicle exterior in a professional setting" fill sizes="50vw" className="object-cover"/></div></div></div></section>;
}

function HowItWorks() {
  const steps = [["1","Enter your ZIP code","Tell us where your vehicle is located."],["2","Select vehicle and package","Choose the vehicle type and detailing option."],["3","Submit your requirements","Share contact details and preferred schedule."],["4","Get connected","Our team reviews the request and helps coordinate suitable provider options."]];
  return <section className="bg-white py-16"><div className="max-shell"><div className="text-center"><p className="section-label">Simple process</p><h2 className="section-title">How It Works.</h2></div><div className="mt-9 grid gap-5 md:grid-cols-4">{steps.map(([number,title,copy]) => <div key={number} className="border-t-2 border-[#009EAD] pt-5"><div className="text-[13px] font-extrabold text-[#009EAD]">0{number}</div><h3 className="mt-3 text-[16px] font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#64748B]">{copy}</p></div>)}</div></div></section>;
}

function Locations() {
  return <section className="section-secondary py-16"><div className="max-shell"><div><p className="section-label">Featured service areas</p><h2 className="section-title">Local Detailing Connections.</h2></div><div className="mt-7 grid gap-4 md:grid-cols-2">{siteConfig.locations.map((location, index) => <article key={location.slug} className="overflow-hidden rounded-md border border-[#DCE7ED] bg-white"><div className="relative h-[210px]"><Image src={index === 0 ? "https://images.unsplash.com/photo-1530089711124-9ca31fb9e863?auto=format&fit=crop&w=1200&q=82" : "https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?auto=format&fit=crop&w=1200&q=82"} alt={`${location.city}, ${location.state}`} fill sizes="50vw" className="object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-[#0C2D45]/80 to-transparent"/><h3 className="absolute bottom-5 left-5 text-[24px] font-extrabold text-white">{location.city}, {location.state}</h3></div><div className="flex items-center justify-between p-5"><Link href={location.slug === "houston" ? "/service-areas/texas/houston" : "/service-areas/nevada/las-vegas"} className="text-sm font-extrabold text-[#102638]">Explore Services</Link><Link href="/get-a-quote" className="text-sm font-extrabold text-[#009EAD]">Request a Quote</Link></div></article>)}</div></div></section>;
}

function PartnerCTA() {
  return <section className="bg-white py-12"><div className="max-shell flex flex-col items-start justify-between gap-5 rounded-md border border-[#DCE7ED] bg-[#F5F9FC] px-6 py-7 sm:flex-row sm:items-center sm:px-8"><div><p className="section-label">For independent detailing businesses</p><h2 className="mt-2 text-[24px] font-extrabold">Grow Your Detailing Business With Us.</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-[#64748B]">Submit your service areas and vehicle specialties for manual review by our team.</p></div><Link href="/become-a-partner" className="btn-primary shrink-0">Become a Partner</Link></div></section>;
}

function Faq() {
  const faqs = [["What detailing vehicle categories are available?","Customers can submit requests for cars, trucks, vans, SUVs, motorcycles, UTVs, golf carts, RVs, trailers, buses, boats and semi-trucks, subject to local provider availability."],["How do I request a detailing package?","Choose a vehicle category and package, then complete the quote form. The selected vehicle and package will be carried into the form where practical."],["How is package pricing determined?","Pricing depends on vehicle size, condition, location and requirements. All approved pricing can be configured centrally; until then, packages display as custom quotes."],["Do you offer mobile detailing?","The request process supports home and workplace locations, subject to independent provider coverage and suitability of the location."],["How are independent providers connected?","Our team reviews the request and may share authorized information with suitable independent providers to help coordinate a response."],["How can I contact Luxe Detail Network?","Use the phone number or WhatsApp link on the website, or complete the contact form."]];
  return <section className="bg-white py-16"><div className="max-shell max-w-4xl"><div className="text-center"><p className="section-label">Common questions</p><h2 className="section-title">Frequently Asked Questions.</h2></div><div className="mt-8 divide-y divide-[#DCE7ED] border-y border-[#DCE7ED]">{faqs.map(([question, answer]) => <details key={question} className="group"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-[15px] font-extrabold text-[#102638]">{question}<ChevronDown size={18} className="shrink-0 transition group-open:rotate-180"/></summary><p className="pb-5 pr-8 text-sm leading-7 text-[#64748B]">{answer}</p></details>)}</div></div></section>;
}

function FinalCTA() {
  const [zip, setZip] = useState("");
  return <section className="dark-section bg-[#0C2D45] py-14 text-white"><div className="max-shell"><div className="grid items-center gap-7 lg:grid-cols-[1fr_560px]"><div><p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#67E8F9]">Start your request</p><h2 className="mt-3 text-[36px] font-extrabold leading-[1.1] text-white sm:text-[44px]">Request Your <span className="text-[#39D3E0]">Service Quote Today!</span></h2><p className="mt-3 text-sm text-[#E2E8F0]">Submitting a request does not confirm a booking or guarantee provider availability.</p></div><div><form action="/get-a-quote" className="grid gap-3 sm:grid-cols-[1fr_auto]"><input name="zip" required pattern="[0-9]{5}" value={zip} onChange={(event) => setZip(event.target.value)} placeholder="Enter ZIP Code" aria-label="ZIP code" className="h-[52px] border-0 px-4 text-[#102638] outline-none focus:ring-4 focus:ring-[#39D3E0]/30"/><button type="submit" className="btn-primary h-[52px]">Get a Free Quote</button></form><div className="mt-4 flex flex-wrap gap-5 text-sm"><a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 font-bold text-white"><Phone size={16}/>{siteConfig.formattedPhone}</a><a href={whatsappUrl(defaultWhatsappMessage())} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-bold text-[#75E2A7]"><MessageCircle size={16}/>Chat on WhatsApp</a></div></div></div></div></section>;
}
