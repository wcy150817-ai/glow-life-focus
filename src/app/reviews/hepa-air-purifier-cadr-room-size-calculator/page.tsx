import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
  Wind,
} from "lucide-react";
import { AirPurifierCadrCalculator } from "./AirPurifierCadrCalculator";

export const metadata: Metadata = {
  title: "True HEPA vs H13 Air Purifiers: CADR & Room-Size Calculator",
  description:
    "Calculate required Smoke CADR and Air Changes per Hour (ACH) by room square footage and ceiling height, and compare US DOE True HEPA vs EN 1822 H13 filters.",
  alternates: {
    canonical:
      "https://www.glowlifefocus.com/reviews/hepa-air-purifier-cadr-room-size-calculator",
  },
};

const airPurifierSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "True HEPA vs H13 Air Purifiers: AHAM 2/3 Rule, CADR & Room-Size ACH Calculator",
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    author: { "@type": "Organization", name: "GlowLifeFocus Editorial" },
    publisher: { "@type": "Organization", name: "GlowLifeFocus" },
    mainEntityOfPage:
      "https://www.glowlifefocus.com/reviews/hepa-air-purifier-cadr-room-size-calculator",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "HEPA Air Purifier CADR & ACH Room Calculator",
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
        name: "What is the AHAM 2/3 Rule for sizing a HEPA air purifier?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Under ANSI/AHAM AC-1, minimum Smoke CADR in CFM should equal at least two-thirds of room area in square feet assuming an 8-foot ceiling (~4.8 Air Changes per Hour, ACH)—such as at least 80 CFM for 120 sq ft or 200 CFM for 300 sq ft.",
        },
      },
      {
        "@type": "Question",
        name: "How do US DOE True HEPA and EN 1822 H13 filters differ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "US DOE True HEPA captures at least 99.97% of 0.3-micron particles, whereas European EN 1822 H13 captures at least 99.95% at Most Penetrating Particle Size (MPPS, ~0.1 to 0.2 microns). Both provide verified sub-micron filtration, unlike unregulated HEPA-type filters.",
        },
      },
      {
        "@type": "Question",
        name: "How do wildfire smoke and high ceilings change CADR math?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For wildfire smoke or heavy allergens, target Smoke CADR at least 100% of room square footage (5 to 6+ ACH at 8-foot ceilings), then scale by Ceiling Height divided by 8: 1.125x for 9-ft, 1.25x for 10-ft, and 1.50x for 12-ft ceilings.",
        },
      },
      {
        "@type": "Question",
        name: "Does a True HEPA filter trap VOCs, cooking odors, or smoke gases?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Mechanical HEPA fibers capture solid particles while VOCs, cooking odors, and wildfire gases pass through. Adsorbing gases requires a canister with grams or pounds of activated carbon pellets rather than thin carbon-coated foam.",
        },
      },
      {
        "@type": "Question",
        name: "Why check UL 2998 zero-ozone certification on air purifiers?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ionizer and plasma modes can emit trace ozone that irritates airways. Selecting mechanical filtration, UL 2998 zero-ozone validation (under 0.005 ppm ozone), or a switchable-off ionizer prevents indoor ozone accumulation.",
        },
      },
    ],
  },
];

export default function AirPurifierCadrGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-slate-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(airPurifierSchema) }}
      />

      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500"
      >
        <div className="flex items-center gap-2">
          <Link href="/" className="hover:text-teal-700 font-medium">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">
            True HEPA vs H13 CADR &amp; Room-Size Guide
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="w-3.5 h-3.5" /> Last updated: November 25, 2026
        </span>
      </nav>

      <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-600 leading-relaxed">
        <strong>FTC Affiliate &amp; Informational Disclosure:</strong> GlowLifeFocus earns commissions from qualifying purchases through sponsored merchant links on this page at zero extra cost to you. Always verify model-specific ANSI/AHAM AC-1 and UL 2998 listings before purchasing.
      </div>

      {/* Hero Verdict Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 card-accent-water">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 border border-teal-200">
            <Wind className="w-3.5 h-3.5" /> Home &amp; Indoor Air Quality
          </span>
          <span className="text-xs font-extrabold uppercase tracking-wider bg-slate-900 text-teal-300 px-2.5 py-1 rounded-md">
            AHAM AC-1 &amp; EN 1822
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
          True HEPA vs H13 Air Purifiers: AHAM 2/3 Rule, CADR &amp; Room-Size ACH Calculator
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Air purifier cartons routinely advertise &ldquo;cleans 1,200 sq ft in 60 minutes&rdquo; on compact units delivering only 140 Cubic Feet per Minute (CFM). That figure assumes just <strong>1 Air Change per Hour (ACH)</strong>—too slow to outpace pollen drift, pet dander resuspension, or wildfire PM2.5 infiltration. Meaningful particulate reduction requires <strong>4.8 to 6.0+ ACH</strong> paired with verified <strong>US DOE True HEPA (&ge;99.97% at 0.3 &mu;m)</strong> or <strong>EN 1822 H13 (&ge;99.95% at MPPS)</strong> media rather than unregulated &ldquo;HEPA-type&rdquo; synthetics. Use the calculator and engineering guide below to size Smoke CADR and 5-year filter costs.
        </p>

        <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-1.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-teal-900">
            Quick Selection Verdict
          </p>
          <p className="text-sm text-slate-800 leading-relaxed">
            Size strictly by <strong>ANSI/AHAM AC-1 Smoke CADR</strong>: target <strong>&ge;2/3 of room sq ft</strong> for daily allergy control (~4.8 ACH at 8-ft ceilings) or <strong>&ge;100% of room sq ft</strong> for wildfire smoke (6.0 ACH), scaled by <strong>Ceiling Height &divide; 8</strong>. Choose sealed <strong>US DOE True HEPA or EN 1822 H13</strong> units with <strong>activated carbon pellets</strong> for VOCs/odors and <strong>UL 2998 zero-ozone</strong> validation.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://pboost.me/w1FHyDG3"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0d9488", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-95 transition"
          >
            <span>Compare True HEPA Air Purifiers (LEVOIT Storefront)</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://bbux.me/XarKz1Cf0"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0f172a", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Check Replacement HEPA &amp; Carbon Filter Packs</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <AirPurifierCadrCalculator />

      {/* 2-Column Pros & Trade-Offs */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-emerald-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" /> True HEPA / H13 + Pellet Carbon Advantages
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li>
              <strong>Verified sub-micron capture:</strong> US DOE True HEPA (&ge;99.97% at 0.3 &mu;m) and EN 1822 H13 (&ge;99.95% at 0.1–0.2 &mu;m MPPS) trap fine wildfire PM2.5, pet dander aerosols, dust-mite allergens, and mold spores.
            </li>
            <li>
              <strong>Standardized CFM throughput:</strong> ANSI/AHAM AC-1 Smoke, Dust, and Pollen CADR figures combine media efficiency with actual fan airflow and gasket seal integrity.
            </li>
            <li>
              <strong>Gas-phase VOC adsorption:</strong> Canisters loaded with grams or pounds of activated carbon pellets adsorb cooking odors, VOCs, and wildfire gases that bypass mechanical fibers.
            </li>
            <li>
              <strong>Zero-ozone mechanical safety:</strong> Mechanical HEPA purifiers verified to UL 2998 (&lt;0.005 ppm ozone) run 24/7 in bedrooms without generating airway-irritating ozone.
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-rose-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-rose-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" /> Spec-Sheet Traps &amp; Sizing Mistakes
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li>
              <strong>1-ACH box-claim inflation:</strong> Dividing a &ldquo;1,440 sq ft in 1 hour&rdquo; headline by 4.8 exposes its real AHAM allergy capacity—roughly 300 sq ft at 8-foot ceiling height.
            </li>
            <li>
              <strong>&ldquo;HEPA-type&rdquo; and &ldquo;HEPA-style&rdquo; labels:</strong> Unregulated lookalike terms carry zero statutory efficiency floor and often leak 5% to 15% of sub-micron smoke particles.
            </li>
            <li>
              <strong>Turbo CADR vs Sleep-mode drop:</strong> Published CADR is tested at noisy maximum speed (52–56 dBA); dimming to 24 dBA Sleep mode typically cuts CFM output by 70%+.
            </li>
            <li>
              <strong>Carbon-sprayed foam pre-filters:</strong> Thin black sponge wraps saturate with household odors in weeks compared with deep honeycomb pellet beds.
            </li>
          </ul>
        </div>
      </section>

      {/* Section 1: ANSI/AHAM AC-1 CADR, 2/3 Rule & Ceiling Math */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-teal-600" /> ANSI/AHAM AC-1 CADR, the 2/3 Rule &amp; Ceiling ACH Math
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Filter percentages alone never show how fast a machine cleans a room: a 99.97% pleat pack paired with a weak fan cleans very little air. The <strong>ANSI/AHAM AC-1</strong> standard measures <strong>Clean Air Delivery Rate (CADR)</strong> in <strong>Cubic Feet per Minute (CFM)</strong>—net particle-free airflow accounting for media capture, fan pressure, and housing bypass.
        </p>

        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            1. Smoke, Dust &amp; Pollen Bands: Why Smoke CADR Is Strictest
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            ANSI/AHAM AC-1 tests portable air cleaners across three particle bands in CFM: <strong>Smoke (0.09–1.0 microns)</strong>, <strong>Dust (0.5–3.0 microns)</strong>, and <strong>Pollen (5.0–11.0 microns)</strong>. Because fine 0.09–1.0 &mu;m combustion aerosols sit near the hardest-to-catch aerodynamic diameter while coarse pollen collides easily with fibers, Smoke CADR is the strictest sizing benchmark—protecting against wildfire PM2.5, soot, and fine pet allergens.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            2. AHAM 2/3 Rule (~4.8 ACH) vs Wildfire Smoke Guideline (5–6+ ACH)
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            The <strong>AHAM 2/3 Rule</strong> sets minimum Smoke CADR at <strong>&ge;2/3 of room area in sq ft</strong> assuming an 8-foot ceiling (~4.8 Air Changes per Hour, ACH). A <strong>120 sq ft bedroom (10 &times; 12 ft)</strong> needs <strong>&ge;80 CFM Smoke CADR</strong>, while a <strong>300 sq ft room (15 &times; 20 ft)</strong> needs <strong>&ge;200 CFM</strong>. Under the <strong>Wildfire Smoke / Heavy Allergen Guideline</strong>, raise Smoke CADR to <strong>&ge;100% of room sq ft</strong> (5 to 6+ ACH)—&ge;120 CFM for 120 sq ft and &ge;300 CFM for 300 sq ft.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            3. Ceiling Multipliers (9–12 ft) &amp; Medium-Speed Noise Headroom
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Purifiers process cubic volume (Length &times; Width &times; Height), so scale 8-foot CADR targets by <strong>Multiplier = Ceiling Height &divide; 8</strong>: <strong>1.125x for 9-ft</strong>, <strong>1.25x for 10-ft</strong>, and <strong>1.50x for 12-ft ceilings</strong>. A 300 sq ft room with 10-ft ceilings (3,000 cu ft) rises from 200 CFM to <strong>250 CFM</strong> for routine allergies and <strong>375 CFM</strong> for 6.0 ACH smoke control. Adding 30%–35% extra CFM lets you maintain 4.8 ACH on quieter Medium speed (~40 dBA) instead of max Turbo.
          </p>
        </div>
      </section>

      {/* Light-Bar Mid-Article CTA */}
      <a
        href="https://pboost.me/w1FHyDG3"
        target="_blank"
        rel="sponsored noopener nofollow"
        referrerPolicy="unsafe-url"
        data-qa="color: #134e4a !important"
        style={{
          background: "#f0fdfa",
          border: "1px solid #99f6e4",
          color: "#134e4a",
        }}
        className="flex items-center justify-between gap-3 p-4 sm:p-5 rounded-2xl hover:bg-teal-100/70 transition group"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-teal-600 shrink-0" />
          <div>
            <p className="text-sm font-extrabold text-teal-950">
              Want to compare Smoke CADR ratings, dBA sleep curves &amp; room console sizes?
            </p>
            <p className="text-xs text-teal-800/80">
              Inspect AHAM Verifide CFM specs and UL 2998 zero-ozone models on the LEVOIT Storefront
            </p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-teal-700 shrink-0 group-hover:translate-x-1 transition-transform" />
      </a>

      {/* Section 2: Filter Media Standards & Gas Filtration */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          US DOE True HEPA vs EN 1822 H13 vs &ldquo;HEPA-Type&rdquo; &amp; Pellet Carbon
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          HEPA pleats trap particles above 0.5 &mu;m via impaction and interception while bouncing ultrafine nanoparticles (&lt;0.08 &mu;m) onto fibers via Brownian diffusion, leaving a worst-case dip around <strong>0.1 to 0.3 microns—the Most Penetrating Particle Size (MPPS)</strong>.
        </p>

        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            True HEPA (99.97% at 0.3 &mu;m) vs EN 1822 H13 (99.95% at MPPS)
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            <strong>US DOE True HEPA</strong> captures <strong>&ge;99.97% of 0.3-micron</strong> particles, whereas European <strong>EN 1822 H13 HEPA</strong> captures <strong>&ge;99.95% at MPPS (~0.1–0.2 microns)</strong>. Both deliver medical-grade residential filtration and typically achieve higher room CADR than tighter H14 media, whose high resistance restricts fan CFM. Skip <strong>&ldquo;HEPA-type&rdquo; or &ldquo;HEPA-style&rdquo;</strong> filters with no regulated floor.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            Activated Carbon Pellets &amp; UL 2998 Zero-Ozone Compliance
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Mechanical HEPA fibers pass gases straight through; adsorbing VOCs, cooking odors, and wildfire gases requires <strong>activated carbon pellets measured in grams or pounds</strong>. Also verify <strong>UL 2998 zero-ozone (&lt;0.005 ppm)</strong> status or a switchable-off ionizer.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Filter Stage</th>
                <th className="p-3.5">Standard</th>
                <th className="p-3.5">Test Size</th>
                <th className="p-3.5">Min Capture</th>
                <th className="p-3.5">Target Pollutants &amp; CFM Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">US True HEPA</td>
                <td className="p-3.5">US DOE / IEST</td>
                <td className="p-3.5">0.3 microns</td>
                <td className="p-3.5">&ge;99.97%</td>
                <td className="p-3.5">PM2.5 smoke, dander, pollen; balanced airflow</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">EN 1822 H13</td>
                <td className="p-3.5">EN 1822 / ISO 29463</td>
                <td className="p-3.5">MPPS (~0.1–0.2 &mu;m)</td>
                <td className="p-3.5">&ge;99.95%</td>
                <td className="p-3.5">Sub-micron aerosols; optimal residential CADR</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">EN 1822 H14</td>
                <td className="p-3.5">EN 1822</td>
                <td className="p-3.5">MPPS (~0.1–0.2 &mu;m)</td>
                <td className="p-3.5">&ge;99.995%</td>
                <td className="p-3.5">Cleanroom resistance; lowers CFM on compact fans</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">&ldquo;HEPA-Type / Style&rdquo;</td>
                <td className="p-3.5">Unregulated</td>
                <td className="p-3.5">Often &ge;2.0 &mu;m</td>
                <td className="p-3.5">None (~85–95%)</td>
                <td className="p-3.5">Coarse dust; weak single-pass smoke capture</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Pellet Carbon Bed</td>
                <td className="p-3.5">Mass (g / lb)</td>
                <td className="p-3.5">Gas (&lt;0.001 &mu;m)</td>
                <td className="p-3.5">Mass-dependent</td>
                <td className="p-3.5">VOCs, cooking fumes &amp; wildfire gases</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Room-Size Matrix, 5-Year Illustrative TCO & Pre-Purchase Checklist */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Room-Size CADR Matrix &amp; Illustrative 5-Year Ownership Math
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Five-year ownership combines 6-to-8-month filter swaps with continuous fan power. In an <strong>illustrative example</strong> running 24/7 at $0.16/kWh, a 14-watt brushless DC motor uses ~123 kWh/year (~$98 over 5 years) versus ~420 kWh/year (~$336 over 5 years) on a 48-watt AC motor. Pairing 8 replacement cycles over 60 months with ceiling-adjusted CFM gives the benchmarks below:
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Room &amp; Ceiling</th>
                <th className="p-3.5">Volume</th>
                <th className="p-3.5">Allergy 4.8 ACH</th>
                <th className="p-3.5">Wildfire 6.0 ACH</th>
                <th className="p-3.5">Illustrative 5-Yr Unit + Filter TCO</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">120 sq ft Bedroom (8 ft)</td>
                <td className="p-3.5">960 cu ft</td>
                <td className="p-3.5">&ge;80 CFM (2/3 Rule)</td>
                <td className="p-3.5">&ge;96–120 CFM</td>
                <td className="p-3.5">~$324 ($100 unit + 8 &times; $28 packs)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">220 sq ft Suite (9 ft)</td>
                <td className="p-3.5">1,980 cu ft</td>
                <td className="p-3.5">&ge;159 CFM</td>
                <td className="p-3.5">&ge;198–248 CFM</td>
                <td className="p-3.5">~$506 ($170 unit + 8 &times; $42 packs)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">300 sq ft Living (8 ft)</td>
                <td className="p-3.5">2,400 cu ft</td>
                <td className="p-3.5">&ge;200 CFM (2/3 Rule)</td>
                <td className="p-3.5">&ge;240–300 CFM</td>
                <td className="p-3.5">~$780 ($260 unit + 8 &times; $65 packs)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">500 sq ft Great Room (10 ft)</td>
                <td className="p-3.5">5,000 cu ft</td>
                <td className="p-3.5">&ge;400 CFM (dual units)</td>
                <td className="p-3.5">&ge;500–625 CFM</td>
                <td className="p-3.5">~$1,094 ($390 pair + 8 &times; $88 sets)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-base font-extrabold text-slate-900">
            4 Pre-Purchase Specification Verification Steps
          </h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              <strong>Check Smoke CADR in CFM:</strong> Divide any 1-ACH square-footage claim by 4.8 (and by Ceiling Height &divide; 8) to verify real allergy room capacity.
            </li>
            <li>
              <strong>Split 400+ CFM open rooms across two purifiers:</strong> Two mid-size 220-CFM consoles clear corners far more quietly than one roaring 450-CFM unit.
            </li>
            <li>
              <strong>Price genuine 6–8 month replacement cylinders:</strong> Verify foam gasket seals and multi-pack HEPA + pellet carbon pricing before buying hardware.
            </li>
            <li>
              <strong>Confirm washable pre-filters, DC motors, and UL 2998:</strong> Vacuumable mesh pre-filters protect inner pleats, brushless DC fans cut power draw, and UL 2998 caps ozone under 0.005 ppm.
            </li>
          </ol>
        </div>
      </section>

      {/* Dark Gradient Promo Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950 text-white rounded-2xl p-6 sm:p-8 space-y-4 shadow-md">
        <p className="text-xs font-extrabold uppercase tracking-wider text-teal-300">
          Indoor Air Quality Consoles &amp; Filter Packs
        </p>
        <h2 className="text-xl sm:text-2xl font-black">
          Compare True HEPA Air Purifiers &amp; Multi-Stage Carbon Refill Cartridges
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
          Inspect Smoke, Dust, and Pollen CFM specs, brushless DC decibel curves, and replacement HEPA + pellet carbon packs:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://pboost.me/w1FHyDG3"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#14b8a6", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold hover:opacity-95 transition"
          >
            <span>Compare True HEPA Air Purifiers (LEVOIT Storefront)</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://bbux.me/XarKz1Cf0"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#334155", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Check Replacement HEPA &amp; Carbon Filter Packs</span>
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
            <span>What is the AHAM 2/3 Rule for sizing a HEPA air purifier?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Under ANSI/AHAM AC-1, minimum Smoke CADR in CFM should equal at least two-thirds of room area in square feet assuming an 8-foot ceiling (~4.8 Air Changes per Hour, ACH)—such as at least 80 CFM for 120 sq ft or 200 CFM for 300 sq ft.
          </p>
        </details>

        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>How do US DOE True HEPA and EN 1822 H13 filters differ?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            US DOE True HEPA captures at least 99.97% of 0.3-micron particles, whereas European EN 1822 H13 captures at least 99.95% at Most Penetrating Particle Size (MPPS, ~0.1 to 0.2 microns). Both provide verified sub-micron filtration, unlike unregulated HEPA-type filters.
          </p>
        </details>

        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>How do wildfire smoke and high ceilings change CADR math?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            For wildfire smoke or heavy allergens, target Smoke CADR at least 100% of room square footage (5 to 6+ ACH at 8-foot ceilings), then scale by Ceiling Height divided by 8: 1.125x for 9-ft, 1.25x for 10-ft, and 1.50x for 12-ft ceilings.
          </p>
        </details>

        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Does a True HEPA filter trap VOCs, cooking odors, or smoke gases?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            No. Mechanical HEPA fibers capture solid particles while VOCs, cooking odors, and wildfire gases pass through. Adsorbing gases requires a canister with grams or pounds of activated carbon pellets rather than thin carbon-coated foam.
          </p>
        </details>

        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Why check UL 2998 zero-ozone certification on air purifiers?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Ionizer and plasma modes can emit trace ozone that irritates airways. Selecting mechanical filtration, UL 2998 zero-ozone validation (under 0.005 ppm ozone), or a switchable-off ionizer prevents indoor ozone accumulation.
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
            href="/reviews/water-filter-pitcher-vs-under-sink-ro"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">
              Home &amp; Filtration
            </p>
            <p className="font-extrabold text-slate-900 text-sm">
              Water Filter Pitcher vs Under-Sink Carbon vs Reverse Osmosis &rarr;
            </p>
          </Link>
          <Link
            href="/reviews/percale-vs-sateen-vs-bamboo-sheets-guide"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">
              Sleep &amp; Textiles
            </p>
            <p className="font-extrabold text-slate-900 text-sm">
              Percale vs Sateen vs Bamboo Sheets: Thread Count &amp; GSM Guide &rarr;
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
