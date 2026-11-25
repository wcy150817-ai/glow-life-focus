import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BedDouble,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { MattressFirmnessSelector } from "./MattressFirmnessSelector";

export const metadata: Metadata = {
  title: "Hybrid vs Memory Foam Mattress Guide: Coil Gauge & PCF",
  description:
    "Compare hybrid vs all-foam mattresses by steel coil gauge (12–15.5), memory foam PCF density, airflow, and sleeper weight. Use our free firmness selector.",
  alternates: {
    canonical: "https://www.glowlifefocus.com/reviews/hybrid-vs-memory-foam-mattress-guide",
  },
};

const mattressSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Hybrid vs Memory Foam Mattress Buying Guide: Coil Gauge, PCF Density & Sleeper Fit",
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    author: { "@type": "Organization", name: "GlowLifeFocus Editorial Research" },
    publisher: { "@type": "Organization", name: "GlowLifeFocus" },
    mainEntityOfPage: "https://www.glowlifefocus.com/reviews/hybrid-vs-memory-foam-mattress-guide",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Mattress Coil Gauge & Sleeper Firmness Estimator",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Does a lower mattress coil gauge mean thicker or thinner steel wire?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Mattress wire gauge follows an inverse scale: lower numbers indicate thicker, stiffer steel wire. Heavy-duty and lumbar-zoned beds use 12 to 13-gauge coils, balanced medium-firm hybrids use 13.5 to 14-gauge coils, and softer contouring layers use 15 to 15.5-gauge pocketed coils.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between foam density (PCF) and firmness (ILD)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Density measured in pounds per cubic foot (PCF) reflects material mass and durability against sagging, whereas Indentation Load Deflection (ILD) measures how soft or firm the foam feels on contact. High-density 5.0 PCF memory foam can still feel plush while lasting 7 to 10 years.",
        },
      },
      {
        "@type": "Question",
        name: "Which mattress type sleeps cooler for hot sleepers: hybrid or all-foam?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pocketed coil hybrids generally sleep cooler than solid-core memory foam mattresses because 6 to 8 inches of open steel springs permit convective airflow beneath the top comfort layers rather than trapping body heat inside a dense polyurethane block.",
        },
      },
      {
        "@type": "Question",
        name: "What base foam density should sleepers over 230 lbs look for?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sleepers over 230 lbs place higher compressive load on transition layers and benefit from 12.5 to 13.5-gauge tempered pocketed coils paired with comfort memory foam of at least 4.0+ PCF or high-resiliency polyfoam rated at 2.0 to 2.5+ PCF.",
        },
      },
    ],
  },
];

export default function MattressGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-slate-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mattressSchema) }}
      />

      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Link href="/" className="hover:text-teal-700 font-medium">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Hybrid vs Memory Foam Mattress Guide</span>
        </div>
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="w-3.5 h-3.5" /> Last updated: November 25, 2026
        </span>
      </nav>

      <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-600 leading-relaxed">
        <strong>FTC Affiliate &amp; Informational Disclosure:</strong> GlowLifeFocus earns commissions from qualifying purchases made via sponsored merchant links on this page at no extra cost to you. Specifications below compile published mattress engineering standards (coil wire gauge, PCF foam density, CertiPUR-US) for general shopping comparison.
      </div>

      {/* Hero Verdict Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 card-accent-sleep">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">
            <BedDouble className="w-3.5 h-3.5" /> Sleep &amp; Spinal Ergonomics
          </span>
          <span className="text-xs font-extrabold uppercase tracking-wider bg-slate-900 text-teal-300 px-2.5 py-1 rounded-md">
            12–15.5 Gauge &amp; PCF Spec Guide
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
          Hybrid vs All-Foam Mattresses: How Coil Gauge &amp; Foam Density Determine 8-Year Durability
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Almost every boxed mattress looks supportive during a 10-minute showroom lie-down or the first thirty nights at home. Premature hammocking—permanent 1-inch body trenches under the hips that trigger morning lower-back stiffness—almost always traces back to hidden spec shortcuts: low-density comfort foams below 2.5 pounds per cubic foot (PCF) or thin 15.5-gauge steel springs carrying heavy compressive loads. Comparing <strong>coil wire gauge</strong>, <strong>comfort foam PCF</strong>, and <strong>support-core airflow</strong> lets you match your sleep posture and body weight before ordering.
        </p>

        <div className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-4 space-y-1.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-950">Quick Engineering Verdict</p>
          <p className="text-sm text-slate-800 leading-relaxed">
            Choose a <strong>pocketed-coil hybrid (13.5–14 gauge coils)</strong> if you sleep warm, weigh over 180 lbs, change positions frequently, or sit on the bed edge daily. Choose a <strong>medium-to-high-density all-foam mattress (3.5–5.0+ PCF)</strong> if partner motion isolation and deep shoulder pressure relief for lightweight side sleeping outweigh maximum bounce.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://app.partnermatic.com/track/1ebfKNisx834DbuEY3PNCtESuFnu_bR_a60Dih_aMWd5YklvuCPyAX2kMl3V_ahsK6eLXZOo6nqbrA1AIl2tY_aHDrteU94jpO68narT7YW_appw_c_c?url=https%3A%2F%2Fwww.casper.com"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0d9488", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-95 transition"
          >
            <span>Compare Zoned Hybrid &amp; Foam Builds at Casper</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://bbux.me/n9xDt3Tbc"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0f172a", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Shop Breathable Sheet Sets at Mellanni Linens</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <MattressFirmnessSelector />

      {/* Pros & Cons Comparison */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-emerald-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Pocketed Hybrid Strengths
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li><strong>Convective core cooling:</strong> Six to eight inches of open air channels between steel coils dissipate body heat far more effectively than solid polyurethane base blocks.</li>
            <li><strong>Stronger perimeter edge support:</strong> Reinforced 13-gauge perimeter coils or high-density foam rails prevent roll-off feeling when couples use the outer third of a Queen or King bed.</li>
            <li><strong>Easier nighttime repositioning:</strong> Spring buoyancy prevents the &ldquo;stuck in quicksand&rdquo; sensation common in slow-rebound viscoelastic memory foam.</li>
            <li><strong>Better heavy-load resilience:</strong> Tempered 12.5–13.5 gauge steel coils resist long-term compression fatigue for sleepers above 230 lbs.</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-rose-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-rose-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" /> All-Foam Strengths &amp; Watch-Outs
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li><strong>Superior motion damping:</strong> Viscoelastic foam absorbs partner tossing, turning, and late-night bed exits with near-zero wave transfer across the surface.</li>
            <li><strong>Zero mechanical spring noise:</strong> Eliminates any possibility of steel coil squeaks on slatted platform frames or adjustable bases over years of use.</li>
            <li><strong>Watch-out — The &ldquo;Weakest Link&rdquo; top layer:</strong> Even on a hybrid, placing 2 inches of cheap &lt;2.5 PCF foam on top causes surface troughs within 18–36 months while the springs underneath remain intact.</li>
            <li><strong>Watch-out — Heat retention:</strong> Dense closed-cell memory foam warms up through the night unless paired with open-cell perforations and breathable percale bedding.</li>
          </ul>
        </div>
      </section>

      {/* Section 1: Coil Gauge & PCF Deep Dive */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-600" /> Decoding Coil Wire Gauge &amp; Memory Foam Density (PCF)
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Marketing terms such as &ldquo;orthopedic luxury plush&rdquo; or &ldquo;aerospace cooling foam&rdquo; have no standardized industry meaning. Two objective manufacturing numbers tell you how a mattress will feel on night one and how long it will hold spinal alignment before softening:
        </p>

        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            1. Inverse Steel Coil Gauge Scale (12 Gauge vs 15.5 Gauge)
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Standard wire gauge works inversely: <strong>smaller gauge numbers represent thicker, stiffer steel wire</strong>. Heavy-duty plus-size mattresses and reinforced center-third lumbar zones use <strong>12 to 13-gauge coils</strong> that strongly resist hip sinkage. Mainstream medium-firm hybrids rely on <strong>13.5 to 14-gauge pocketed coils</strong> for balanced contouring and support, whereas plush euro-top beds or micro-coil comfort layers use thinner <strong>15 to 15.5-gauge wire</strong> that flexes readily under lighter side sleepers.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            2. Foam Density (PCF) vs Surface Firmness (ILD)
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Shoppers frequently confuse foam <em>density</em> with <em>firmness</em>. Density—measured in <strong>pounds per cubic foot (PCF)</strong>—weighs how much actual polymer vs trapped air occupies a 12&Prime; &times; 12&Prime; &times; 12&Prime; cube, governing structural longevity. Firmness—measured by <strong>Indentation Load Deflection (ILD)</strong>—measures the pounds of force required to compress a 4-inch foam sample by 25%. A comfort layer can be soft (14 ILD) yet high-density (4.5 PCF), or firm (32 ILD) yet low-density (1.5 PCF). Industry durability benchmarks classify memory foam under <strong>2.5 PCF</strong> as entry/guest grade (1–3 year lifespan), <strong>3.0 to 4.0 PCF</strong> as mid-tier daily use (3–6 years), and <strong>4.5 to 6.0+ PCF</strong> as high-durability commercial grade (7–10+ years). For polyurethane support base cores in all-foam beds, look for at least <strong>1.8 PCF</strong> (standard) or <strong>2.0–2.5+ PCF</strong> high-resiliency (HR) foam for heavier bodies.
          </p>
        </div>
      </section>

      {/* Light-Bar CTA */}
      <a
        href="https://app.partnermatic.com/track/547e_a4fesfVpw3_aUutzyu27BtHCr1kr4Dwpmye6IVaDT2rKbfaX5o"
        target="_blank"
        rel="sponsored noopener nofollow"
        referrerPolicy="unsafe-url"
        data-qa="color: #134e4a !important"
        style={{ background: "#f0fdfa", border: "1px solid #99f6e4", color: "#134e4a" }}
        className="flex items-center justify-between gap-3 p-4 sm:p-5 rounded-2xl hover:bg-teal-100/70 transition group"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-teal-600 shrink-0" />
          <div>
            <p className="text-sm font-extrabold text-teal-950">
              Upgrading your bed setup? Pair your mattress with breathable deep-pocket sheets &amp; protectors
            </p>
            <p className="text-xs text-teal-800/80">
              Browse percale, bamboo-blend, and quilted mattress pad collections at Linens &amp; Hutch
            </p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-teal-700 shrink-0 group-hover:translate-x-1 transition-transform" />
      </a>

      {/* Section 2: Head-to-Head Specification Table */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Side-by-Side Engineering Comparison: All-Foam vs Pocketed Coil Hybrid
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Specification</th>
                <th className="p-3.5">All-Foam (Memory / Polyfoam)</th>
                <th className="p-3.5">Pocketed Coil Hybrid</th>
                <th className="p-3.5">Zoned Heavy-Duty Hybrid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Support Core</td>
                <td className="p-3.5">6&Prime;–8&Prime; polyfoam (target 1.8+ PCF)</td>
                <td className="p-3.5">6&Prime;–8&Prime; wrapped coils (13.5–15 ga)</td>
                <td className="p-3.5">8&Prime; tempered coils (12–13.5 ga)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Comfort Layer Target</td>
                <td className="p-3.5">2&Prime;–4&Prime; memory foam (3.5–5.0 PCF)</td>
                <td className="p-3.5">2&Prime;–3&Prime; foam or latex transition</td>
                <td className="p-3.5">2&Prime;–3&Prime; high-PCF / latex comfort</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Passive Heat Dissipation</td>
                <td className="p-3.5">Low to Moderate</td>
                <td className="p-3.5">High convective coil airflow</td>
                <td className="p-3.5">High convective coil airflow</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Partner Motion Isolation</td>
                <td className="p-3.5">Highest absorption</td>
                <td className="p-3.5">Good (individually wrapped springs)</td>
                <td className="p-3.5">Moderate (firmer surface rebound)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Perimeter Edge Sitting</td>
                <td className="p-3.5">Compresses noticeably</td>
                <td className="p-3.5">Reinforced steel or foam rails</td>
                <td className="p-3.5">Minimal sinkage on perimeter</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Queen Weight (Typical)</td>
                <td className="p-3.5">65 – 95 lbs (easier solo setup)</td>
                <td className="p-3.5">95 – 135 lbs (two-person lift)</td>
                <td className="p-3.5">120 – 155+ lbs</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Sleeper Weight Matrix & Warranty Fine Print */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Sleeper Body-Weight Matrix &amp; Warranty Indentation Rules
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          A 6.5/10 medium-firm mattress feels firm to a 115-lb side sleeper (who barely compresses the top inch) yet feels soft to a 250-lb stomach sleeper (who sinks straight into the transition core). Match your household&apos;s primary weight bracket below:
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Sleeper Weight</th>
                <th className="p-3.5">Side Sleeper Target</th>
                <th className="p-3.5">Back Sleeper Target</th>
                <th className="p-3.5">Stomach Sleeper Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Under 130 lbs (59 kg)</td>
                <td className="p-3.5">Plush / Medium-Soft (4.5–5.5), 3&Prime;+ comfort layer</td>
                <td className="p-3.5">Medium (5.5–6.0) all-foam or plush hybrid</td>
                <td className="p-3.5">Medium-Firm (6.0–6.5) thin top foam</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">130 – 230 lbs (59–104 kg)</td>
                <td className="p-3.5">Medium (5.5–6.5) zoned shoulder relief</td>
                <td className="p-3.5">Medium-Firm (6.0–7.0) 14-ga hybrid</td>
                <td className="p-3.5">Firm (7.0–7.5) lumbar-zoned hybrid</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Over 230 lbs (104+ kg)</td>
                <td className="p-3.5">Medium-Firm (6.5) 13-ga coils + 4.0+ PCF foam</td>
                <td className="p-3.5">Firm (7.0–8.0) 12.5–13 ga hybrid</td>
                <td className="p-3.5">Extra-Firm (7.5–8.5) minimal sink</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-base font-extrabold text-slate-900">4 Pre-Purchase Trial, Slat &amp; Warranty Checks</h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li><strong>Check the unloaded sag threshold in the warranty PDF:</strong> Most mattress warranties only cover permanent visible indentations exceeding <strong>1.0 inch or 1.5 inches</strong> measured with zero weight on the bed—meaning gradual foam softening without a deep visible trench is rarely covered after the trial ends.</li>
            <li><strong>Measure platform bed slat spacing:</strong> Most brands void structural warranties if wooden slats sit wider than <strong>3.0 inches apart</strong> or use sagging flexible bowed slats without center legs on Queen/King frames.</li>
            <li><strong>Confirm trial return or restocking fees:</strong> Many online brands offer 90-to-365-night sleep trials, but verify whether return pickup deducts a $99 processing fee or whether bundled pillows/protectors are final sale.</li>
            <li><strong>Verify CertiPUR-US or GREENGUARD Gold foam certifications:</strong> CertiPUR-US confirms polyurethane foams are made without ozone depleters, heavy metals, PBDE flame retardants, and maintain low VOC off-gassing (&lt;0.5 ppm).</li>
          </ol>
        </div>
      </section>

      {/* Dark Promo Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white rounded-2xl p-6 sm:p-8 space-y-4 shadow-md">
        <p className="text-xs font-extrabold uppercase tracking-wider text-teal-300">Official Sleep Trial &amp; Bedding Stores</p>
        <h2 className="text-xl sm:text-2xl font-black">
          Compare Zoned Mattresses &amp; Cooling Sheet Weaves Direct from Official Stores
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
          Check current bundle discounts, sleep trial windows, and deep-pocket sheet sizing directly on verified merchant storefronts:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://app.partnermatic.com/track/1ebfKNisx834DbuEY3PNCtESuFnu_bR_a60Dih_aMWd5YklvuCPyAX2kMl3V_ahsK6eLXZOo6nqbrA1AIl2tY_aHDrteU94jpO68narT7YW_appw_c_c?url=https%3A%2F%2Fwww.casper.com"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#14b8a6", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold hover:opacity-95 transition"
          >
            <span>Explore Hybrid &amp; Foam Mattresses at Casper</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://bbux.me/n9xDt3Tbc"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#334155", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Compare Sheet &amp; Pillowcase Sets at Mellanni</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Collapsible FAQ */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-teal-600" /> Frequently Asked Questions
        </h2>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Does a lower mattress coil gauge mean thicker or thinner steel wire?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Mattress wire gauge follows an inverse scale: lower numbers indicate thicker, stiffer steel wire. Heavy-duty and lumbar-zoned beds use 12 to 13-gauge coils, balanced medium-firm hybrids use 13.5 to 14-gauge coils, and softer contouring layers use 15 to 15.5-gauge pocketed coils.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>What is the difference between foam density (PCF) and firmness (ILD)?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Density measured in pounds per cubic foot (PCF) reflects material mass and durability against sagging, whereas Indentation Load Deflection (ILD) measures how soft or firm the foam feels on contact. High-density 5.0 PCF memory foam can still feel plush while lasting 7 to 10 years.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Which mattress type sleeps cooler for hot sleepers: hybrid or all-foam?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Pocketed coil hybrids generally sleep cooler than solid-core memory foam mattresses because 6 to 8 inches of open steel springs permit convective airflow beneath the top comfort layers rather than trapping body heat inside a dense polyurethane block.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>What base foam density should sleepers over 230 lbs look for?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Sleepers over 230 lbs place higher compressive load on transition layers and benefit from 12.5 to 13.5-gauge tempered pocketed coils paired with comfort memory foam of at least 4.0+ PCF or high-resiliency polyfoam rated at 2.0 to 2.5+ PCF.
          </p>
        </details>
      </section>

      {/* Related Guides */}
      <section className="space-y-4">
        <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-teal-600" /> Related Sleep &amp; Home Buying Guides
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/reviews/percale-vs-sateen-vs-bamboo-sheets-guide"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Bedding &amp; Textiles</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Percale vs Sateen vs Bamboo Sheets: Thread Count &amp; GSM Cooling Guide &rarr;
            </p>
          </Link>
          <Link
            href="/reviews/water-filter-pitcher-vs-under-sink-ro"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Home Filtration</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Water Filter Pitcher vs Under-Sink Carbon vs RO: 5-Year Refill Calculator &rarr;
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
