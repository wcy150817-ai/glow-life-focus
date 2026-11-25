import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Droplets,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { WaterFilterCostCalculator } from "./WaterFilterCostCalculator";

export const metadata: Metadata = {
  title: "Water Filter Pitcher vs Under-Sink vs RO: 5-Yr Cost & NSF",
  description:
    "Decode NSF/ANSI 42, 53, 58 & 401 standards and calculate 5-year replacement cartridge costs across filter pitchers, carbon blocks, and RO systems.",
  alternates: {
    canonical: "https://www.glowlifefocus.com/reviews/water-filter-pitcher-vs-under-sink-ro",
  },
};

const waterSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Water Filter Pitcher vs Under-Sink Carbon vs Reverse Osmosis: NSF Standards & 5-Year Cost",
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    author: { "@type": "Organization", name: "GlowLifeFocus Editorial Research" },
    publisher: { "@type": "Organization", name: "GlowLifeFocus" },
    mainEntityOfPage: "https://www.glowlifefocus.com/reviews/water-filter-pitcher-vs-under-sink-ro",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "5-Year Water Filter Cartridge & Per-Gallon Cost Calculator",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the difference between NSF/ANSI 42 and NSF/ANSI 53 water filter certifications?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "NSF/ANSI 42 covers non-health aesthetic effects such as chlorine taste, odor, and particulate sediment, whereas NSF/ANSI 53 certifies reduction of specific health-related contaminants regulated by the U.S. EPA and Health Canada, including lead, Cryptosporidium cysts, VOCs, and PFOA/PFOS.",
        },
      },
      {
        "@type": "Question",
        name: "Does a carbon block filter remove Total Dissolved Solids (TDS) or fluoride?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Activated carbon blocks leave dissolved mineral ions intact (so TDS meters read nearly the same before and after filtration) and generally do not remove fluoride, nitrates, or pentavalent arsenic. Reducing dissolved ionic solids requires an NSF/ANSI 58 reverse osmosis membrane or specialized ion-exchange media.",
        },
      },
      {
        "@type": "Question",
        name: "Why can a $35 water pitcher cost more over 5 years than an under-sink system?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Standard 40-gallon pitcher cartridges require frequent replacement for households consuming 3 to 5 gallons of drinking and cooking water per day—adding up to 135 to 225+ cartridges over five years—whereas 800-gallon under-sink catalytic carbon sets typically need only two changes per year.",
        },
      },
      {
        "@type": "Question",
        name: "What does NSF/ANSI 401 certify on modern drinking water systems?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "NSF/ANSI 401 addresses up to 15 emerging and incidental compounds detected at trace levels in public water supplies, including over-the-counter medications (ibuprofen, naproxen), prescription pharmaceuticals, herbicides, DEET, and bisphenol A (BPA).",
        },
      },
    ],
  },
];

export default function WaterFilterGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-slate-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(waterSchema) }}
      />

      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Link href="/" className="hover:text-teal-700 font-medium">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Water Filter 5-Year Cost &amp; NSF Guide</span>
        </div>
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="w-3.5 h-3.5" /> Last updated: November 25, 2026
        </span>
      </nav>

      <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-600 leading-relaxed">
        <strong>FTC Affiliate &amp; Informational Disclosure:</strong> GlowLifeFocus earns commissions from qualifying purchases through sponsored merchant links on this page at zero extra cost to you. Certification scopes are model-specific; always verify the official Performance Data Sheet (PDS) and NSF International listing before buying.
      </div>

      {/* Hero Verdict Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 card-accent-water">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 border border-teal-200">
            <Droplets className="w-3.5 h-3.5" /> Home &amp; Drinking Water Filtration
          </span>
          <span className="text-xs font-extrabold uppercase tracking-wider bg-slate-900 text-teal-300 px-2.5 py-1 rounded-md">
            NSF/ANSI 42 &middot; 53 &middot; 58 &middot; 401
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
          Water Filter Pitcher vs Under-Sink Carbon vs Reverse Osmosis: NSF Standards &amp; 5-Year Refill Math
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Water filtration uses the classic razor-and-blade pricing model: a $35 countertop pitcher looks far cheaper on the retail shelf than a $150 under-sink carbon block or a $300 reverse osmosis (RO) system, yet 40-gallon loose carbon refills quickly invert the five-year ownership math for families of two or more. Worse, many buyers assume any &ldquo;NSF tested&rdquo; badge removes lead, PFAS, and dissolved solids—when basic NSF/ANSI 42 pitchers are certified only for chlorine taste and odor. Use our 5-year calculator and certification guide below to match filtration media to your municipal Consumer Confidence Report (CCR) or well test.
        </p>

        <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-1.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-teal-900">Quick Selection Verdict</p>
          <p className="text-sm text-slate-800 leading-relaxed">
            Renters drinking under 1.5 gallons daily who only dislike chlorine taste are well served by a <strong>pitcher</strong>. Households targeting <strong>lead, cysts, VOCs, and PFOA/PFOS</strong> while keeping natural calcium/magnesium minerals get the lowest per-gallon cost from a <strong>multi-stage NSF 53 + 401 under-sink carbon block</strong>. Choose <strong>NSF 58 Reverse Osmosis</strong> if your tap test shows elevated nitrates, fluoride, pentavalent arsenic, or high TDS (&gt;350 ppm).
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://bbux.me/c9xzDEzw"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0d9488", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-95 transition"
          >
            <span>Compare NSF-Certified Under-Sink &amp; RO Filters at Aquasana</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://app.partnermatic.com/track/449betXAA924PyCxx6DhBoPcswcdRErVxxxzEcPfV2ga2NdfgvJVoBM"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0f172a", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Check Whole-House &amp; Countertop Systems (Official Store)</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <WaterFilterCostCalculator />

      {/* Pros & Cons Card */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-emerald-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Under-Sink Carbon &amp; RO Advantages
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li><strong>Longer contact time &amp; sub-micron density:</strong> Pressurized solid catalytic carbon blocks force water through 0.5-micron pores, capturing particulate lead, cysts, and PFAS that channel past loose pitcher granules.</li>
            <li><strong>On-demand cooking &amp; pot-filling flow:</strong> Dedicated faucets deliver 0.5 to 2.0 gallons per minute without waiting 10 minutes for a 10-cup fridge pitcher to drip refill.</li>
            <li><strong>Lower 5-year cost per gallon:</strong> High-capacity 600–800 gallon filter sets push replacement costs down toward pennies per gallon for multi-person kitchens.</li>
            <li><strong>True dissolved ion removal (RO only):</strong> Semi-permeable NSF 58 RO membranes strip dissolved heavy salts, hexavalent chromium, fluoride, and nitrates.</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-rose-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-rose-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" /> Trade-Offs &amp; Label Traps to Watch
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li><strong>&ldquo;Tested to NSF standards&rdquo; vs Official Certification:</strong> Brands writing &ldquo;tested in an independent lab to NSF 53&rdquo; have not necessarily undergone formal NSF International, WQA, or IAPMO plant audits and listing.</li>
            <li><strong>RO wastewater (brine) discharge:</strong> Traditional tanked RO units reject 2 to 4 gallons of rinse water to the drain per 1 gallon purified (tankless RO improves this to roughly 1:1 or 2:1 purified-to-drain).</li>
            <li><strong>Cabinet space &amp; sink hole requirements:</strong> Dedicated-faucet systems need an existing soap-dispenser knockout hole or drilling a standard 1/2&Prime; to 7/8&Prime; hole, unless you select a direct cold-line inline filter.</li>
            <li><strong>TDS handheld meter confusion:</strong> Cheap $12 TDS pens measure electrical conductivity from beneficial calcium and magnesium—so a carbon block reading 180 ppm before and after is working normally, not broken.</li>
          </ul>
        </div>
      </section>

      {/* Section 1: Deep Dive into NSF/ANSI Standards */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-teal-600" /> How NSF/ANSI 42, 53, 58 &amp; 401 Certifications Actually Work
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Under NSF International and ANSI consensus rules, certification is <strong>both model-specific and contaminant-claim-specific</strong>. Seeing &ldquo;NSF/ANSI 53&rdquo; on a carton does not mean the cartridge removes all 50+ health contaminants listed inside Standard 53—it means the unit is certified only for the exact subset printed on its official <strong>Performance Data Sheet (PDS)</strong>.
        </p>

        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            1. NSF/ANSI 42 — Aesthetic Chlorine, Chloramine &amp; Particulate Classes
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Standard 42 governs non-health sensory improvements: reducing free chlorine taste and odor, chloramine (used by many U.S. utilities as a longer-lasting secondary disinfectant that requires catalytic carbon rather than basic coconut shell granules), and particulate sediment graded from Class I (finest 0.5–1 micron particles) to Class VI (coarse sand/rust).
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            2. NSF/ANSI 53 &amp; 401 — Regulated Health Threats &amp; Emerging Pharmaceuticals
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            <strong>NSF/ANSI 53</strong> covers regulated health hazards established by the U.S. EPA and Health Canada—most notably dissolved and particulate <strong>lead</strong>, <strong>mercury</strong>, <strong>asbestos</strong>, protozoan cysts (<em>Cryptosporidium</em> and <em>Giardia</em>), <strong>volatile organic compounds (VOCs)</strong>, and forever chemicals <strong>PFOA/PFOS</strong>. <strong>NSF/ANSI 401</strong> adds up to 15 emerging trace compounds detected in modern surface water supplies, including ibuprofen, naproxen, estrone, phenytoin, DEET, herbicides (metolachlor, linuron), and bisphenol A (BPA).
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            3. NSF/ANSI 58 — Point-of-Use Reverse Osmosis Membranes
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Carbon adsorption cannot reliably strip monovalent or dissolved inorganic ions. <strong>NSF/ANSI 58</strong> governs reverse osmosis membranes paired with pre- and post-carbon stages, certifying percentage reduction of Total Dissolved Solids (TDS), fluoride, nitrates/nitrites, hexavalent and trivalent chromium, barium, cadmium, radium, and pentavalent arsenic. Because pure RO permeate has near-zero mineral content and slightly acidic pH, many households select RO models with a calcite/corosex remineralizer stage for smoother drinking taste.
          </p>
        </div>
      </section>

      {/* Light-Bar CTA */}
      <a
        href="https://bbux.me/c9xzDEzw"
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
              Want to inspect official Performance Data Sheets (PDS) &amp; refill subscription pricing?
            </p>
            <p className="text-xs text-teal-800/80">
              Compare 2-stage, 3-stage Claryum, and OptimH2O Reverse Osmosis specs at Aquasana
            </p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-teal-700 shrink-0 group-hover:translate-x-1 transition-transform" />
      </a>

      {/* Section 2: Technology & Contaminant Table */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Filtration Architecture Comparison: Pitcher vs Under-Sink Carbon vs RO
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Metric</th>
                <th className="p-3.5">Standard Gravity Pitcher</th>
                <th className="p-3.5">Multi-Stage Under-Sink Carbon</th>
                <th className="p-3.5">Under-Sink Reverse Osmosis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Typical Standards</td>
                <td className="p-3.5">NSF/ANSI 42 (select models 53)</td>
                <td className="p-3.5">NSF/ANSI 42, 53 &amp; 401</td>
                <td className="p-3.5">NSF/ANSI 42, 53, 58 &amp; 401</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Lead &amp; PFAS (PFOA/PFOS)</td>
                <td className="p-3.5">Only on higher-cost long-last pods</td>
                <td className="p-3.5">High (verify model PDS)</td>
                <td className="p-3.5">High (membrane + carbon block)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Fluoride, Nitrates &amp; TDS</td>
                <td className="p-3.5">Not removed by standard carbon</td>
                <td className="p-3.5">Retains TDS minerals; minimal F-</td>
                <td className="p-3.5">Reduces TDS, fluoride &amp; nitrates</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Rated Cartridge Life</td>
                <td className="p-3.5">40 – 120 gallons</td>
                <td className="p-3.5">600 – 800+ gallons (6 months)</td>
                <td className="p-3.5">6–12 mo pre/post; 24 mo RO membrane</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Drain Water Waste</td>
                <td className="p-3.5">Zero</td>
                <td className="p-3.5">Zero</td>
                <td className="p-3.5">1:1 (tankless) to 3:1 (tanked)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: 5-Year Illustrative TCO Breakdown & Checklist */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Illustrative 5-Year Cartridge Math at 3 Gallons/Day (5,475 Gallons Total)
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Three gallons per day covers drinking glasses, coffee/tea kettles, and pasta or soup pots for a two-to-three-person kitchen. Plugging 5,475 five-year gallons into illustrative hardware and cartridge replacement assumptions highlights why low upfront sticker prices can mislead:
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">System Tier (Illustrative)</th>
                <th className="p-3.5">Initial Unit</th>
                <th className="p-3.5">5-Yr Refill Count</th>
                <th className="p-3.5">5-Yr Total Cost</th>
                <th className="p-3.5">Effective Cost / Gal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">40-Gal Basic Pitcher ($8/pod)</td>
                <td className="p-3.5">$35</td>
                <td className="p-3.5">137 pods</td>
                <td className="p-3.5">$1,131</td>
                <td className="p-3.5">~$0.21 / gal</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">800-Gal Under-Sink Carbon ($65/set)</td>
                <td className="p-3.5">$140</td>
                <td className="p-3.5">7–10 sets</td>
                <td className="p-3.5">$595 – $790</td>
                <td className="p-3.5">~$0.11–$0.14 / gal</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Under-Sink RO ($85/yr pack)</td>
                <td className="p-3.5">$280</td>
                <td className="p-3.5">5 annual packs</td>
                <td className="p-3.5">$705</td>
                <td className="p-3.5">~$0.13 / gal</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-base font-extrabold text-slate-900">4 Pre-Purchase Verification Steps</h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li><strong>Pull your zip code&apos;s annual municipal Consumer Confidence Report (CCR):</strong> Check whether your utility disinfects with free chlorine or chloramine, and inspect 90th-percentile lead, nitrate, and PFAS test tables before overspending on unneeded stages.</li>
            <li><strong>Look up the exact model number on NSF.org or WQA.org:</strong> Confirm the certifying body&apos;s public database lists the model rather than relying solely on box-front marketing icons.</li>
            <li><strong>Check proprietary twist-lock cartridge lock-in:</strong> Verify current replacement pack prices before buying hardware; some discounted $99 systems charge $110 every six months for proprietary Twist-Lock pods.</li>
            <li><strong>Check under-sink cold water shutoff valve size:</strong> Most U.S. kitchen angle stops use 3/8&Prime; compression fittings—confirm the kit includes a brass T-adapter so installation requires only an adjustable wrench.</li>
          </ol>
        </div>
      </section>

      {/* Dark Promo Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950 text-white rounded-2xl p-6 sm:p-8 space-y-4 shadow-md">
        <p className="text-xs font-extrabold uppercase tracking-wider text-teal-300">Official Filtration Manufacturer</p>
        <h2 className="text-xl sm:text-2xl font-black">
          Compare Under-Sink Claryum, Countertop &amp; Reverse Osmosis Systems at Aquasana
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
          Inspect official NSF/ANSI 42, 53, and 401 Performance Data Sheets, Water-for-Life refill pricing, and current seasonal promotions directly on the manufacturer storefront:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://bbux.me/c9xzDEzw"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#14b8a6", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold hover:opacity-95 transition"
          >
            <span>Explore Under-Sink &amp; RO Filters at Aquasana</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://app.partnermatic.com/track/449betXAA924PyCxx6DhBoPcswcdRErVxxxzEcPfV2ga2NdfgvJVoBM"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#334155", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>View Whole-House &amp; Shower Filtration Tiers</span>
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
            <span>What is the difference between NSF/ANSI 42 and NSF/ANSI 53 water filter certifications?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            NSF/ANSI 42 covers non-health aesthetic effects such as chlorine taste, odor, and particulate sediment, whereas NSF/ANSI 53 certifies reduction of specific health-related contaminants regulated by the U.S. EPA and Health Canada, including lead, Cryptosporidium cysts, VOCs, and PFOA/PFOS.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Does a carbon block filter remove Total Dissolved Solids (TDS) or fluoride?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            No. Activated carbon blocks leave dissolved mineral ions intact (so TDS meters read nearly the same before and after filtration) and generally do not remove fluoride, nitrates, or pentavalent arsenic. Reducing dissolved ionic solids requires an NSF/ANSI 58 reverse osmosis membrane or specialized ion-exchange media.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Why can a $35 water pitcher cost more over 5 years than an under-sink system?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Standard 40-gallon pitcher cartridges require frequent replacement for households consuming 3 to 5 gallons of drinking and cooking water per day—adding up to 135 to 225+ cartridges over five years—whereas 800-gallon under-sink catalytic carbon sets typically need only two changes per year.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>What does NSF/ANSI 401 certify on modern drinking water systems?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            NSF/ANSI 401 addresses up to 15 emerging and incidental compounds detected at trace levels in public water supplies, including over-the-counter medications (ibuprofen, naproxen), prescription pharmaceuticals, herbicides, DEET, and bisphenol A (BPA).
          </p>
        </details>
      </section>

      {/* Related Guides */}
      <section className="space-y-4">
        <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-teal-600" /> Related Everyday Buying Guides
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/reviews/daily-skincare-ingredient-checker"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Beauty &amp; Skincare</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Daily Skincare Active Layering &amp; pH Compatibility Checker &rarr;
            </p>
          </Link>
          <Link
            href="/reviews/hybrid-vs-memory-foam-mattress-guide"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Sleep &amp; Ergonomics</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Hybrid vs Memory Foam Mattresses: Coil Gauge &amp; PCF Density Guide &rarr;
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
