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
  Sprout,
  Sun,
} from "lucide-react";
import { HydroponicDliCostCalculator } from "./HydroponicDliCostCalculator";

export const metadata: Metadata = {
  title: "Countertop Hydroponic Herb Gardens: PPFD, EC & kWh Calculator",
  description:
    "Calculate monthly LED electricity cost and Daily Light Integral (DLI) for countertop hydroponic basil, lettuce, and cherry tomatoes, plus EC and pH targets.",
  alternates: {
    canonical:
      "https://www.glowlifefocus.com/reviews/indoor-hydroponic-garden-ppfd-electricity-calculator",
  },
};

const hydroponicSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Countertop Hydroponic Herb Gardens: LED Wattage, PPFD/DLI Spectrum & Monthly Electricity Calculator",
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    author: { "@type": "Organization", name: "GlowLifeFocus Editorial Research" },
    publisher: { "@type": "Organization", name: "GlowLifeFocus" },
    mainEntityOfPage:
      "https://www.glowlifefocus.com/reviews/indoor-hydroponic-garden-ppfd-electricity-calculator",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Countertop Hydroponic LED Electricity, PPFD/DLI & EC Calculator",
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
        name: "How much electricity does a 24W hydroponic garden use monthly?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Using Monthly kWh = (Actual_LED_Watts * Hours_Per_Day * 30) / 1000, a 24W LED herb garden running 16 hours daily consumes 11.52 kWh per month (140.16 kWh per year). At an illustrative $0.16/kWh U.S. residential rate, running the LED hood costs about $1.84 per month (~$22.43 per year).",
        },
      },
      {
        "@type": "Question",
        name: "What PPFD and DLI do basil, lettuce, and dwarf tomatoes need?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Leafy lettuce thrives at 150-250 µmol/m²/s PPFD (DLI 14-17 mol/m²/day over 14-18 hours, staying below the tip-burn threshold). Culinary basil prefers 200-300 µmol/m²/s PPFD (DLI 12-18 mol/m²/day over 14-16 hours with mandatory dark rest), while dwarf cherry tomatoes and peppers require 300-450+ µmol/m²/s plus potassium and calcium bloom nutrients.",
        },
      },
      {
        "@type": "Question",
        name: "Why should grow lights not run 24 hours a day?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Culinary herbs, leafy greens, and fruiting nightshades require 6 to 10 hours of daily darkness for cellular respiration, root sugar transport, and stomatal regulation. Running LEDs 24 hours straight wastes 33% to 50% more electricity than 16-to-18-hour schedules while increasing leaf chlorosis and inner-head lettuce tip-burn.",
        },
      },
      {
        "@type": "Question",
        name: "What reservoir EC and pH prevent yellow hydroponic leaves?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Maintain reservoir pH at 5.5-6.5 (target ~6.0 for lettuce, 5.5-6.0 for culinary basil) so chelated iron and calcium remain soluble. Keep Electrical Conductivity (EC) at 0.8-1.6 mS/cm for lettuce, 1.0-1.6 mS/cm for basil, and 1.8-2.8 mS/cm for blooming dwarf tomatoes, changing water every 14 days.",
        },
      },
      {
        "@type": "Question",
        name: "How do DWC pumps and stainless basins stop root rot and algae?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Warm kitchen water holds less dissolved oxygen, inviting anaerobic Pythium root rot in stagnant jars. Silent submersible Deep Water Culture (DWC) pumps oxygenate roots on timed cycles, while opaque BPA-free or 304 stainless steel basins block stray LED light that triggers green algae blooms.",
        },
      },
    ],
  },
];

export default function CountertopHydroponicGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-slate-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hydroponicSchema) }}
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
            Countertop Hydroponic PPFD, EC &amp; kWh Guide
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="w-3.5 h-3.5" /> Last updated: November 25, 2026
        </span>
      </nav>

      <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-600 leading-relaxed">
        <strong>FTC Affiliate &amp; Informational Disclosure:</strong> GlowLifeFocus earns commissions from qualifying purchases via sponsored links on this page at zero extra cost to you. Verify adapter wattage, mast height, and basin specs on official product sheets before buying.
      </div>

      {/* Hero Verdict Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 card-accent-water">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 border border-teal-200">
            <Sprout className="w-3.5 h-3.5" /> Kitchen &amp; Indoor Growing
          </span>
          <span className="text-xs font-extrabold uppercase tracking-wider bg-slate-900 text-teal-300 px-2.5 py-1 rounded-md">
            PPFD &middot; DLI &middot; EC &amp; kWh MATH
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
          Countertop Hydroponic Herb Gardens: LED Wattage, PPFD/DLI Spectrum &amp; Monthly Electricity Calculator
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Indoor garden listings routinely advertise &ldquo;100W equivalent full-spectrum LEDs&rdquo; on compact units drawing just 15 to 24 real watts. That shorthand triggers two opposite worries: fearing a 16-hour grow timer will inflate the monthly electric bill, or assuming a low-wattage herb hood can ripen heavy-feeding cherry tomatoes alongside butterhead lettuce. Reliable indoor yields come down to matching <strong>Photosynthetic Photon Flux Density (PPFD, µmol/m²/s)</strong>, <strong>Daily Light Integral (DLI)</strong>, root oxygenation, and reservoir <strong>Electrical Conductivity (EC) + pH</strong> to one compatible crop group.
        </p>

        <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-1.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-teal-900">
            Quick Selection Verdict
          </p>
          <p className="text-sm text-slate-800 leading-relaxed">
            For <strong>leafy lettuce, arugula, and baby greens</strong>, a <strong>20W–24W</strong> adjustable LED deck delivering 150–250 µmol/m²/s (14–17 DLI) runs for under $2/month at average U.S. utility rates. For <strong>culinary basil, mint, parsley, and cilantro</strong>, pick a <strong>24W–36W active Deep Water Culture (DWC)</strong> unit with an opaque BPA-free or <strong>304 stainless steel</strong> basin and a 16h-on / 8h-off timer. Step up to a <strong>36W–60W+ high-mast deck</strong> for <strong>dwarf cherry tomatoes or mini peppers</strong>.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://pboost.me/WdqKgIc"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0d9488", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-95 transition"
          >
            <span>Explore Smart Countertop Hydroponic Systems at LetPot</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://bbux.me/NarK02Ef4"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0f172a", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Compare Pod Refills, Nutrients &amp; Stainless Gardens (LetPot)</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <HydroponicDliCostCalculator />

      {/* Pros & Trade-Offs Card */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-emerald-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Active Countertop DWC Advantages
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li>
              <strong>Predictable sub-$3/month kWh cost:</strong> Horticultural SMD diodes convert 20W–36W real wall power into targeted PAR light, costing ~$1.50 to $3.00 monthly on a 16-hour schedule.
            </li>
            <li>
              <strong>Root oxygenation prevents stagnant rot:</strong> Submersible silent circulation pumps aerate nutrient water on timed intervals, protecting submerged roots from anaerobic <em>Pythium</em> root rot.
            </li>
            <li>
              <strong>Faster vegetative harvest cycles:</strong> Direct root access to chelated A+B minerals at pH 5.5–6.5 speeds leaf growth while avoiding indoor potting-soil fungus gnats.
            </li>
            <li>
              <strong>Light-tight algae suppression:</strong> Opaque BPA-free resin and 304 stainless steel basins block stray photons so green algae cannot colonize nutrient water.
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-rose-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-rose-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" /> Trade-Offs &amp; Spec Traps to Watch
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li>
              <strong>&ldquo;Equivalent wattage&rdquo; label inflation:</strong> Boxes claiming &ldquo;120W equivalent&rdquo; often ship with a 24V / 1A (24W) adapter—verify real input watts before planting fruiting crops.
            </li>
            <li>
              <strong>12-pod deck crowding:</strong> Planting every hole suits upright chives or baby greens, whereas bushy basil or micro-dwarf tomatoes shade neighbors unless half the holes are capped.
            </li>
            <li>
              <strong>Upper-cabinet clearance limits:</strong> Masts extending to 19–24 inches often exceed standard 18-inch kitchen upper-cabinet gaps, requiring island or sideboard placement.
            </li>
            <li>
              <strong>Hard tap-water pH drift:</strong> Alkaline tap water (&gt;180 ppm calcium carbonate) pushes reservoir pH above 6.8, locking out iron and yellowing young basil leaves.
            </li>
          </ul>
        </div>
      </section>

      {/* Section 1: Controlled-Environment Light Physics */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <Sun className="w-5 h-5 text-teal-600" /> Plant Light Physics: Actual Watts, PPFD, Spectrum &amp; DLI Math
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Household bulbs use <strong>lumens</strong> or <strong>lux</strong> weighted toward green-yellow human vision (~555 nm). Chlorophyll absorbs blue (430–460 nm) and red (640–670 nm) photons inside the 400–700 nm <strong>PAR</strong> waveband, so grow panels must be rated by photon flux.
        </p>

        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            1. Canopy PPFD (µmol/m²/s) and Mast-Height Drop-Off
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            <strong>Photosynthetic Photon Flux Density (PPFD)</strong> counts PAR micromoles hitting one square meter of foliage per second (µmol/m²/s). Without reflective tent walls, raising a 24W LED arm from <strong>4 inches (10 cm)</strong> to <strong>12 inches (30 cm)</strong> above seedlings scatters light sideways, cutting canopy PPFD by over half and causing leggy etiolation. Hold the hood 4 to 6 inches above tops as plants grow.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            2. Daily Light Integral Formula: DLI = PPFD &times; Hours &times; 0.0036
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            <strong>Daily Light Integral (DLI, mol/m²/day)</strong> sums the total PAR photons a leaf receives over 24 hours. Multiplying PPFD by photoperiod hours and <strong>0.0036</strong> (3,600 seconds/hour &divide; 1,000,000 µmol/mol) converts instantaneous flux into daily moles. For example, <strong>250 µmol/m²/s &times; 16 hours &times; 0.0036 = 14.4 mol/m²/day</strong>—hitting the sweet spot for aromatic sweet basil and crisphead romaine.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            3. Mandatory Dark Rest, Lettuce Tip-Burn &amp; Full-Spectrum Diodes
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Herbs and fruiting plants need <strong>6 to 10 hours of darkness</strong> nightly for root respiration and circadian stomatal control. Lettuce also carries an upper DLI ceiling: pushing lettuce past <strong>17 mol/m²/day</strong> in still indoor air drives growth faster than transpiration can deliver calcium to enclosed inner leaves, causing brown <strong>calcium tip-burn</strong> even when reservoir calcium is sufficient. Modern 4000K high-CRI white + 450 nm blue + 660 nm deep-red arrays replace harsh legacy purple LEDs, rendering natural leaf colors so growers can spot early iron or nitrogen deficiencies.
          </p>
        </div>
      </section>

      {/* Light-Bar Mid-Article CTA */}
      <a
        href="https://pboost.me/WdqKgIc"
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
              Want app-scheduled photoperiod timers, automated nutrient dosing &amp; 304 stainless basins?
            </p>
            <p className="text-xs text-teal-800/80">
              Compare 12-pod to 21-pod smart DWC countertop gardens and adjustable LED wattage tiers at LetPot
            </p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-teal-700 shrink-0 group-hover:translate-x-1 transition-transform" />
      </a>

      {/* Section 2: Crop-by-Crop PPFD, DLI, EC & pH Matrix */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-teal-600" /> Validated Crop Targets: PPFD, DLI, EC &amp; pH Matrix
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Every pod in a single-basin garden shares the same nutrient solution and light bar. Grouping crops with matching <strong>Electrical Conductivity (EC)</strong> and <strong>PPFD</strong> prevents osmotic leaf burn on low-EC lettuce (0.8–1.6 mS/cm) or flower drop on high-EC dwarf tomatoes (1.8–2.8 mS/cm).
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Crop Group</th>
                <th className="p-3.5">Canopy PPFD</th>
                <th className="p-3.5">Target DLI</th>
                <th className="p-3.5">Photoperiod</th>
                <th className="p-3.5">Reservoir EC</th>
                <th className="p-3.5">Target pH</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Leafy Lettuce &amp; Baby Greens</td>
                <td className="p-3.5">150 – 250 µmol/m²/s</td>
                <td className="p-3.5">14 – 17 mol/m²/day</td>
                <td className="p-3.5">14 – 18 h</td>
                <td className="p-3.5">0.8 – 1.6 mS/cm</td>
                <td className="p-3.5">5.5 – 6.5 (~6.0)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Culinary Basil, Mint &amp; Parsley</td>
                <td className="p-3.5">200 – 300 µmol/m²/s</td>
                <td className="p-3.5">12 – 18 mol/m²/day</td>
                <td className="p-3.5">14 – 16 h (dark rest)</td>
                <td className="p-3.5">1.0 – 1.6 mS/cm</td>
                <td className="p-3.5">5.5 – 6.0</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Cilantro, Dill &amp; Chives</td>
                <td className="p-3.5">180 – 260 µmol/m²/s</td>
                <td className="p-3.5">12 – 16 mol/m²/day</td>
                <td className="p-3.5">14 – 16 h</td>
                <td className="p-3.5">1.0 – 1.5 mS/cm</td>
                <td className="p-3.5">5.8 – 6.5</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Dwarf Cherry Tomatoes &amp; Peppers</td>
                <td className="p-3.5">300 – 450+ µmol/m²/s</td>
                <td className="p-3.5">18 – 26+ mol/m²/day</td>
                <td className="p-3.5">16 – 18 h</td>
                <td className="p-3.5">1.8 – 2.8 mS/cm (K/Ca bloom)</td>
                <td className="p-3.5">5.8 – 6.3</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          <strong>Two-part A + B nutrient mixing rule:</strong> Bottle A separates calcium nitrate and chelated iron from Bottle B&apos;s phosphates and sulfates. Mixing concentrated A and B directly precipitates insoluble calcium sulfate (gypsum)—always dilute Part A into the water tank first before adding Part B.
        </p>
      </section>

      {/* Section 3: DWC Circulation vs Passive Wick + Electricity & Consumable Math */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <Droplets className="w-5 h-5 text-teal-600" /> DWC Circulation, Basin Materials &amp; Monthly Electricity Math
        </h2>

        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            Active Deep Water Culture (DWC) vs Wick &amp; Ebb Circulation
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Warm 72°F–75°F kitchen water holds less dissolved oxygen than cool soil water. Passive capillary-wick planters and static Kratky jars suffice for baby greens, but dense herb or tomato root masses quickly strip oxygen from stagnant tanks, inviting slimy brown <em>Pythium</em> root rot. Active DWC and ebb-style circulation systems pulse a silent submersible pump (&lt;30 dB) on timed cycles to oxygenate roots and homogenize mineral EC. Pairing active aeration with an <strong>opaque BPA-free resin</strong> or <strong>food-grade 304 stainless steel</strong> reservoir blocks light penetration that triggers green algae blooms in nutrient water, while stainless basins sanitize effortlessly between cycles.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            Illustrative Monthly Electricity Cost Formula &amp; Tier Comparison
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Compute monthly energy draw with <strong>Monthly kWh = (Actual_LED_Watts &times; Hours_Per_Day &times; 30) &divide; 1,000</strong>. As an illustrative example, a <strong>24W countertop herb garden running 16 hours/day</strong> uses <strong>11.52 kWh/month</strong>—about <strong>$1.84/mo</strong> at $0.16/kWh:
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">System Tier (Illustrative)</th>
                <th className="p-3.5">Actual Draw</th>
                <th className="p-3.5">Schedule</th>
                <th className="p-3.5">Monthly kWh</th>
                <th className="p-3.5">At $0.16/kWh</th>
                <th className="p-3.5">At $0.35/kWh</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Compact 6-Pod Herb Starter</td>
                <td className="p-3.5">15 W</td>
                <td className="p-3.5">15 h / day</td>
                <td className="p-3.5">6.75 kWh</td>
                <td className="p-3.5">~$1.08 / mo</td>
                <td className="p-3.5">~$2.36 / mo</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Standard 12-Pod Smart DWC</td>
                <td className="p-3.5">24 W</td>
                <td className="p-3.5">16 h / day</td>
                <td className="p-3.5">11.52 kWh</td>
                <td className="p-3.5">~$1.84 / mo</td>
                <td className="p-3.5">~$4.03 / mo</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">36W Stainless / High-Mast</td>
                <td className="p-3.5">36 W</td>
                <td className="p-3.5">16 h / day</td>
                <td className="p-3.5">17.28 kWh</td>
                <td className="p-3.5">~$2.76 / mo</td>
                <td className="p-3.5">~$6.05 / mo</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">48W Fruiting Tomato Deck</td>
                <td className="p-3.5">48 W</td>
                <td className="p-3.5">17 h / day</td>
                <td className="p-3.5">24.48 kWh</td>
                <td className="p-3.5">~$3.92 / mo</td>
                <td className="p-3.5">~$8.57 / mo</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-base font-extrabold text-slate-900">
            5 Pre-Purchase &amp; Reservoir Verification Steps
          </h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              <strong>Verify DC power-brick output watts:</strong> Multiply adapter Volts &times; Amps (such as 24V &times; 1A = 24W) rather than trusting &ldquo;100W equivalent&rdquo; box claims.
            </li>
            <li>
              <strong>Check 18-inch under-cabinet height clearance:</strong> Confirm extended mast height before placing tall tomato-capable gardens beneath wall cabinets.
            </li>
            <li>
              <strong>Cap every unused deck hole:</strong> Opaque pod covers stop overhead LEDs from shining into nutrient water and growing green algae.
            </li>
            <li>
              <strong>Confirm universal sponge compatibility:</strong> Reusable slotted baskets that accept bulk peat or coco-coir sponges let you sow inexpensive packet seeds.
            </li>
            <li>
              <strong>Dump and refill the reservoir every 14 days:</strong> Complete water swaps flush unabsorbed salts and reset trace-mineral balance.
            </li>
          </ol>
        </div>
      </section>

      {/* Dark Promo Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950 text-white rounded-2xl p-6 sm:p-8 space-y-4 shadow-md">
        <p className="text-xs font-extrabold uppercase tracking-wider text-teal-300">
          Smart Countertop Hydroponic Hardware
        </p>
        <h2 className="text-xl sm:text-2xl font-black">
          Compare Adjustable-Wattage LED &amp; 304 Stainless Gardens at LetPot
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
          Review verified LED wattage specs, mast clearances, auto-watering kits, and A+B nutrient bundles on the official store:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://pboost.me/WdqKgIc"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#14b8a6", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold hover:opacity-95 transition"
          >
            <span>Explore Smart Countertop Hydroponic Systems at LetPot</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://bbux.me/NarK02Ef4"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#334155", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Compare Pod Refills, Nutrients &amp; Stainless Gardens (LetPot)</span>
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
            <span>How much electricity does a 24W hydroponic garden use monthly?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Using Monthly kWh = (Actual_LED_Watts * Hours_Per_Day * 30) / 1000, a 24W LED herb garden running 16 hours daily consumes 11.52 kWh per month (140.16 kWh per year). At an illustrative $0.16/kWh U.S. residential rate, running the LED hood costs about $1.84 per month (~$22.43 per year).
          </p>
        </details>

        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>What PPFD and DLI do basil, lettuce, and dwarf tomatoes need?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Leafy lettuce thrives at 150-250 µmol/m²/s PPFD (DLI 14-17 mol/m²/day over 14-18 hours, staying below the tip-burn threshold). Culinary basil prefers 200-300 µmol/m²/s PPFD (DLI 12-18 mol/m²/day over 14-16 hours with mandatory dark rest), while dwarf cherry tomatoes and peppers require 300-450+ µmol/m²/s plus potassium and calcium bloom nutrients.
          </p>
        </details>

        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Why should grow lights not run 24 hours a day?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Culinary herbs, leafy greens, and fruiting nightshades require 6 to 10 hours of daily darkness for cellular respiration, root sugar transport, and stomatal regulation. Running LEDs 24 hours straight wastes 33% to 50% more electricity than 16-to-18-hour schedules while increasing leaf chlorosis and inner-head lettuce tip-burn.
          </p>
        </details>

        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>What reservoir EC and pH prevent yellow hydroponic leaves?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Maintain reservoir pH at 5.5-6.5 (target ~6.0 for lettuce, 5.5-6.0 for culinary basil) so chelated iron and calcium remain soluble. Keep Electrical Conductivity (EC) at 0.8-1.6 mS/cm for lettuce, 1.0-1.6 mS/cm for basil, and 1.8-2.8 mS/cm for blooming dwarf tomatoes, changing water every 14 days.
          </p>
        </details>

        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>How do DWC pumps and stainless basins stop root rot and algae?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Warm kitchen water holds less dissolved oxygen, inviting anaerobic Pythium root rot in stagnant jars. Silent submersible Deep Water Culture (DWC) pumps oxygenate roots on timed cycles, while opaque BPA-free or 304 stainless steel basins block stray LED light that triggers green algae blooms.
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
            <p className="text-xs font-bold text-teal-700 uppercase">Water Chemistry</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Water Filter Pitcher vs Under-Sink Carbon vs Reverse Osmosis &rarr;
            </p>
          </Link>
          <Link
            href="/reviews/loose-leaf-vs-tea-bags-water-temp-caffeine-calculator"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Kitchen Science</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Loose-Leaf vs Tea Bags: Steep Temperature &amp; L-Theanine Guide &rarr;
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
