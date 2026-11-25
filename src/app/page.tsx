import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "GlowLifeFocus — Skincare, Sleep Wellness, Home & Everyday Buying Guides (2026)",
  description:
    "Independent specification comparisons, active skincare compatibility checkers, sleep firmness calculators, and 5-year home ownership cost models.",
  alternates: {
    canonical: "https://www.glowlifefocus.com",
  },
};

const VERTICALS = [
  {
    id: "skincare-beauty",
    badge: "Beauty & Skincare",
    title: "Active Skincare & Personal Care",
    summary:
      "Formulation pH compatibility, retinoid vs exfoliant scheduling, UV filter stability, and cost-per-ounce breakdowns.",
    guideHref: "/reviews/daily-skincare-ingredient-checker",
    guideLabel: "Interactive Skincare Active Layering & pH Compatibility Checker",
  },
  {
    id: "sleep-wellness",
    badge: "Sleep & Recovery",
    title: "Mattresses, Bedding & Sleep Ergonomics",
    summary:
      "Pocketed coil gauge, memory foam density (PCF), ILD firmness targets by body weight, and breathable bedding weaves.",
    guideHref: "/reviews/hybrid-vs-memory-foam-mattress-guide",
    guideLabel: "Hybrid vs All-Foam Mattress ILD Firmness & Sleeper Position Guide",
  },
  {
    id: "home-living",
    badge: "Home & Filtration",
    title: "Water Filtration & Healthy Home Systems",
    summary:
      "NSF/ANSI 42, 53, 58 & 401 contaminant reduction specs and 5-year replacement cartridge cost-per-gallon models.",
    guideHref: "/reviews/water-filter-pitcher-vs-under-sink-ro",
    guideLabel: "Pitcher vs Under-Sink Carbon vs Reverse Osmosis 5-Year Cost Calculator",
  },
  {
    id: "digital-essentials",
    badge: "Everyday Tech & Security",
    title: "Household Digital Safety & Productivity",
    summary:
      "Zero-knowledge family password vaults, passkey support, emergency digital access kits, and annual seat math.",
    guideHref: "/reviews/family-password-manager-comparison",
    guideLabel: "Family Password Manager Architecture & 5-Seat Cost Comparison",
  },
];

const homeSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "GlowLifeFocus",
  url: "https://www.glowlifefocus.com",
  description:
    "Specification-driven consumer buying guides and interactive ownership calculators across skincare, wellness, home living, and everyday essentials.",
};

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      <section className="bg-gradient-to-br from-teal-900 via-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-12 space-y-6">
        <span className="inline-block bg-teal-500/20 border border-teal-400/30 text-teal-200 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          Specification-Driven Consumer Research
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight max-w-3xl">
          Smarter Everyday Buying Decisions Backed by Real Specs &amp; Ownership Math
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
          GlowLifeFocus cuts through marketing buzzwords with interactive ingredient checkers, ergonomic firmness models, and 5-year consumable cost calculators across beauty, wellness, home living, and household tech.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/reviews/daily-skincare-ingredient-checker"
            className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm transition"
          >
            Launch Skincare Compatibility Tool &rarr;
          </Link>
          <Link
            href="/reviews/water-filter-pitcher-vs-under-sink-ro"
            className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl text-sm transition"
          >
            Compare 5-Year Water Filter Costs
          </Link>
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700">Core Verticals</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Explore Buying Guides &amp; Interactive Calculators
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VERTICALS.map((v) => (
            <div
              key={v.id}
              id={v.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-sm"
            >
              <div className="space-y-2.5">
                <span className="inline-block text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded">
                  {v.badge}
                </span>
                <h3 className="text-xl font-bold text-slate-900">{v.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{v.summary}</p>
              </div>
              <div className="pt-2 border-t border-slate-100">
                <Link
                  href={v.guideHref}
                  className="text-sm font-bold text-teal-700 hover:text-teal-900 hover:underline"
                >
                  {v.guideLabel} &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <h3 className="font-bold text-slate-900">1. Published Technical Data</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            We evaluate NSF/ANSI filtration standards, foam density ratings, and active formulation percentages—never invented star scores.
          </p>
        </div>
        <div className="space-y-2">
          <h3 className="font-bold text-slate-900">2. Multi-Year Ownership Cost</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Sticker prices hide refill and subscription lock-in. Our calculators model 3- to 5-year consumable and renewal costs upfront.
          </p>
        </div>
        <div className="space-y-2">
          <h3 className="font-bold text-slate-900">3. Clear FTC Disclosure</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Outbound merchant links are clearly disclosed and never inflate retail checkout prices. Read our{" "}
            <Link href="/editorial-policy" className="text-teal-700 underline">
              Editorial Policy
            </Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
