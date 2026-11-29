import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const cities: Record<string, { city: string; state: string; text: string }> = {
  "tx/houston": {
    city: "Houston",
    state: "Texas",
    text: "Request detailing services in Houston and nearby locations where independent provider coverage is available."
  },
  "nv/las-vegas": {
    city: "Las Vegas",
    state: "Nevada",
    text: "Request detailing services in Las Vegas and nearby locations where independent provider coverage is available."
  }
};

export async function generateMetadata({ params }: { params: Promise<{ state: string; city: string }> }): Promise<Metadata> {
  const p = await params;
  const c = cities[`${p.state}/${p.city}`];
  return c ? { title: `Detailing Services in ${c.city}, ${c.state}`, description: c.text } : {};
}

export default async function Page({ params }: { params: Promise<{ state: string; city: string }> }) {
  const p = await params;
  const c = cities[`${p.state}/${p.city}`];
  if (!c) notFound();

  return (
    <main>
      <section className="bg-slate-50 py-16">
        <div className="max-shell">
          <p className="eyebrow">{c.state} service area</p>
          <h1 className="mt-4 text-5xl font-bold text-slate-900">Detailing Services in {c.city}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{c.text}</p>
          <Link href="/get-a-quote" className="btn-primary mt-7">Request a Quote</Link>
        </div>
      </section>
      <section className="section">
        <div className="max-shell">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {["Car & SUV Detailing", "Motorcycle & Powersports", "RV & Trailer Detailing", "Boat Detailing", "Semi-Truck Detailing", "Interior & Exterior Detailing"].map((service) => (
              <article key={service} className="rounded-lg border border-slate-200 p-6">
                <h2 className="font-bold text-slate-900">{service}</h2>
                <Link href="/get-a-quote" className="mt-4 inline-block text-sm font-bold text-blue-600">Request a Quote →</Link>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500">Service availability depends on location and independent provider coverage.</p>
        </div>
      </section>
    </main>
  );
}
