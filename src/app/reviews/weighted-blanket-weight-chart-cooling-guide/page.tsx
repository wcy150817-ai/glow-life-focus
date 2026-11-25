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
import { WeightedBlanketCalculator } from "./WeightedBlanketCalculator";

export const metadata: Metadata = {
  title: "Weighted Blanket Weight Calculator: Glass Beads vs Knit Cotton",
  description:
    "Calculate ideal single-sleeper weighted blanket pounds using the 10% occupational therapy heuristic and compare micro-glass beads vs open-knit cotton weaves.",
  alternates: {
    canonical: "https://www.glowlifefocus.com/reviews/weighted-blanket-weight-chart-cooling-guide",
  },
};

const blanketSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Weighted Blanket Weight Calculator (10% Rule): Micro-Glass Beads vs Hand-Knitted Cotton Cooling Guide",
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    author: { "@type": "Organization", name: "GlowLifeFocus Editorial Research" },
    publisher: { "@type": "Organization", name: "GlowLifeFocus" },
    mainEntityOfPage:
      "https://www.glowlifefocus.com/reviews/weighted-blanket-weight-chart-cooling-guide",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Single-Sleeper Weighted Blanket Weight & Cooling Calculator",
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
        name: "Should I round up or round down when between weighted blanket tiers?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Round down to the lower standard tier—especially for side sleepers or anyone new to Deep Pressure Stimulation (DPS). A 140 lb adult whose 10% target is 14 lbs generally sleeps more comfortably under a 12 lb throw than a 15 lb blanket.",
        },
      },
      {
        "@type": "Question",
        name: "Why size a weighted blanket to the sleeper instead of a Queen or King bed?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Traditional comforters drape 10 to 14 inches over bed rails because down weighs under 5 lbs. On a 15 to 25 lb weighted blanket, overhang pulls off the mattress edge by gravity, concentrating ankle drag and sliding onto the floor overnight.",
        },
      },
      {
        "@type": "Question",
        name: "Which sleeps cooler: bamboo micro-glass bead blankets or chunky hand-knitted cotton?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Hand-knitted chunky cotton sleeps coolest because 100% of its weight comes from dense organic cotton yarn with open airflow gaps and zero internal pockets. Among quilted bead blankets, bamboo viscose or cotton percale shells sleep far cooler than polyester minky plush.",
        },
      },
      {
        "@type": "Question",
        name: "How do micro-glass beads compare to plastic poly-pellets?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Micro-glass beads (0.8 to 1.0 mm) have over twice the specific gravity of plastic poly-pellets, creating thinner, quieter, smoother 4x4-inch or 5x5-inch stitched baffle pockets without plastic rustle or washer warping.",
        },
      },
      {
        "@type": "Question",
        name: "Who should avoid using a weighted blanket for safety reasons?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Weighted blankets are unsafe for infants, toddlers, or anyone unable to lift the blanket independently. Adults with untreated sleep apnea, severe asthma, COPD, claustrophobia, or diabetic neuropathy should consult a physician before use.",
        },
      },
    ],
  },
];

export default function WeightedBlanketGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-slate-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blanketSchema) }}
      />

      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Link href="/" className="hover:text-teal-700 font-medium">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Weighted Blanket Weight Chart &amp; Cooling Guide</span>
        </div>
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="w-3.5 h-3.5" /> Last updated: November 25, 2026
        </span>
      </nav>

      <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-600 leading-relaxed">
        <strong>FTC Affiliate &amp; Informational Disclosure:</strong> GlowLifeFocus earns commissions from qualifying purchases through sponsored merchant links on this page at zero extra cost to you. Specifications cover independent adult single-sleeper sizing only and are not medical advice; weighted blankets are unsafe for infants, toddlers, or anyone unable to lift the blanket independently.
      </div>

      {/* Hero Verdict Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 card-accent-sleep">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">
            <BedDouble className="w-3.5 h-3.5" /> Sleep &amp; Deep-Pressure Ergonomics
          </span>
          <span className="text-xs font-extrabold uppercase tracking-wider bg-slate-900 text-teal-300 px-2.5 py-1 rounded-md">
            10% BODY-WEIGHT RULE
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
          Weighted Blanket Weight Calculator (10% Rule): Micro-Glass Beads vs Hand-Knitted Cotton Cooling Guide
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Two mistakes drive most weighted blanket returns: buying a 20 or 25 lb King blanket to match a mattress frame rather than individual body weight, and choosing a polyester-padded quilt that traps sweat within an hour. Occupational therapy <strong>Deep Pressure Stimulation (DPS)</strong> guidelines target roughly <strong>10% of single-sleeper adult body weight</strong> (an 8% to 12% window) concentrated atop the mattress so zero overhang drags over bed rails. Use the calculator and engineering guide below to match poundage, baffle size, and cooling weave.
        </p>

        <div className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-4 space-y-1.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-950">Quick Specification Verdict</p>
          <p className="text-sm text-slate-800 leading-relaxed">
            Aim for <strong>10% of individual adult body weight</strong> and <strong>round down</strong> if between standard tiers (10, 12, 15, 20, or 25 lbs). Hot sleepers above 70&deg;F get maximum airflow from a <strong>hand-knitted chunky cotton blanket</strong> with open weave gaps and zero internal fill pockets. Sleepers preferring a flat sheet drape should select a <strong>bamboo viscose or cotton percale shell filled with 0.8&ndash;1.0 mm micro-glass beads</strong> in 4&times;4&Prime; stitched baffles rather than noisy plastic poly-pellets or heat-trapping minky plush.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://pboost.me/NdqkfwF4"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0d9488", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-95 transition"
          >
            <span>Explore Cooling Bamboo &amp; Cotton Weighted Blankets at YNM</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://bbux.me/J9xyZC8b1"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0f172a", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Compare Knitted &amp; Duvet Weighted Blanket Sizes (YNM)</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <WeightedBlanketCalculator />

      {/* Pros & Trade-Offs Card */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-emerald-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Micro-Glass Bead &amp; Knit Cotton Advantages
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li><strong>Thin, contouring mass distribution:</strong> High-density micro-glass beads (~2.5 g/cm&sup3;) create slim 4&times;4&Prime; quilted baffles that hug shoulders smoothly without stiff poly-pellet bulk.</li>
            <li><strong>Unrestricted open-loop cooling (chunky knit):</strong> Hand-knitted cotton blankets build 12 to 25 lbs entirely from thick layered organic cotton yarn, venting body heat through open weave apertures.</li>
            <li><strong>Silent nocturnal posture shifts:</strong> Fine 0.8&ndash;1.0 mm glass spheres glide quietly like beach sand, avoiding the crunchy beanbag rustle of 4 mm plastic pellets near the ear.</li>
            <li><strong>Zero sheet-stealing tug-of-war:</strong> Single-sleeper 48&times;72&Prime; and 48&times;78&Prime; footprints isolate steady downward pressure onto one person without disturbing a partner.</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-rose-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-rose-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" /> Sizing Traps, Thermal Risks &amp; Safety Limits
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li><strong>Mattress-rail overhang drag:</strong> Draping an 80&times;87&Prime; King blanket off the sides of a Queen bed lets gravity pull unsupported edges downward, making a 20 lb blanket feel heavier while sliding off at night.</li>
            <li><strong>Hidden polyester batting inside &ldquo;cooling&rdquo; shells:</strong> Low-cost quilted blankets often pack polyester fiberfill around coarse beads, trapping humid sweat despite a bamboo outer label.</li>
            <li><strong>Home washer drum torque limits:</strong> Wet 20 and 25 lb blankets strain residential spin bearings, requiring removable washable duvet covers or commercial laundromat front-loaders.</li>
            <li><strong>Strict pediatric &amp; mobility exclusions:</strong> Unsafe for infants, toddlers, or anyone unable to lift and push the full weight away unassisted.</li>
          </ul>
        </div>
      </section>

      {/* Section 1: 10% Heuristic, Overhang Mechanics & Safety */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-teal-600" /> How the 10% Deep Pressure Stimulation Rule &amp; Overhang Physics Work
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Weighted blankets apply <strong>Deep Pressure Stimulation (DPS)</strong>—uniform mechanical loading across skin and joint mechanoreceptors without localized pinch points. Preventing morning hip soreness or floor slippage requires balancing <strong>surface pressure</strong> against mattress top dimensions.
        </p>

        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            1. The 8% to 12% Heuristic—and Why Rounding Down Protects Side-Sleeper Joints
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Occupational therapy practitioners use <strong>10% of individual adult body weight</strong> inside an <strong>8% gentle to 12% firm window</strong> (so a 150 lb sleeper targets ~15 lbs). Because commercial blankets ship in <strong>10, 12, 15, 20, and 25 lb</strong> steps, buyers frequently land mid-tier—such as 14 lbs for a 140 lb frame or 17.5 lbs for a 175 lb frame. When between tiers or new to DPS, <strong>round down</strong>: side sleepers concentrate load onto outer hip and shoulder joints, where overshooting weight increases shear during turns.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            2. Why Sizing by Queen or King Mattress Dimensions Backfires
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Never size a weighted blanket by mattress dimensions alone. Down comforters drape 12 inches past bed rails only because down is nearly weightless. A Queen surface measures <strong>60&times;80 inches</strong>, while an individual weighted throw measures <strong>48&times;72 inches</strong> or <strong>48&times;78 inches</strong> so sheet friction supports all four edges. When an oversized 80&times;87-inch blanket hangs off a Queen or King bed, overhang pulling off the edge concentrates drag across shins and shoulders—making a 20 lb blanket feel heavier while sliding off at night. Couples of different weights also avoid center tenting drafts by using two separate single throws instead of one shared King blanket.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            3. Mandatory Safety Boundaries &amp; Contraindications
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Weighted blankets are unsafe for <strong>infants, toddlers, or anyone unable to lift the blanket independently</strong> due to suffocation and chest compression risks. Adults with untreated sleep apnea, severe asthma, COPD, claustrophobia, low blood pressure, or diabetic neuropathy should obtain physician clearance before use.
          </p>
        </div>
      </section>

      {/* Light-Bar Mid-Article CTA */}
      <a
        href="https://pboost.me/NdqkfwF4"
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
              Comparing 48&times;72&Prime; single-sleeper throws vs 60&times;80&Prime; cooling bamboo and cotton grids?
            </p>
            <p className="text-xs text-teal-800/80">
              Explore Cooling Bamboo &amp; Cotton Weighted Blankets at YNM across 10 lb to 25 lb tiers
            </p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-teal-700 shrink-0 group-hover:translate-x-1 transition-transform" />
      </a>

      {/* Section 2: Weight Chart & Fill Engineering */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Adult Single-Sleeper Weight Chart &amp; Fill Media Engineering
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Internal fill media governs thickness, acoustic noise, and durability. Budget blankets rely on <strong>3&ndash;5 mm plastic polypropylene poly-pellets</strong> (~0.9 g/cm&sup3;), which require bulky pocket volume plus layers of insulating polyester batting to disguise lumpy beads—producing audible rustle and dryer warping risk. Premium quilted blankets substitute <strong>0.8&ndash;1.0 mm soda-lime micro-glass beads</strong> (~2.5 g/cm&sup3;) sealed inside tight <strong>4&times;4-inch or 5&times;5-inch stitched baffle pockets</strong>, cutting profile thickness in half while preventing corner clumping. By contrast, <strong>hand-knitted chunky cotton</strong> eliminates loose fill completely, deriving 100% of its weight from dense multi-ply cotton yarn loops.
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Adult Body Weight</th>
                <th className="p-3.5">8%&ndash;12% DPS Window</th>
                <th className="p-3.5">Recommended Tier</th>
                <th className="p-3.5">Single-Sleeper Size</th>
                <th className="p-3.5">Posture &amp; Fit Guidance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">90 &ndash; 115 lbs</td>
                <td className="p-3.5">7.2 &ndash; 13.8 lbs</td>
                <td className="p-3.5 font-semibold text-teal-800">10 lbs</td>
                <td className="p-3.5">41&times;60&Prime; or 48&times;72&Prime;</td>
                <td className="p-3.5">Keeps actual ratio near 8.7%&ndash;11.1% without joint overload</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">120 &ndash; 145 lbs</td>
                <td className="p-3.5">9.6 &ndash; 17.4 lbs</td>
                <td className="p-3.5 font-semibold text-teal-800">12 lbs</td>
                <td className="p-3.5">48&times;72&Prime; Throw</td>
                <td className="p-3.5">Rounds down cleanly for side sleepers &amp; first-time DPS users</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">150 &ndash; 185 lbs</td>
                <td className="p-3.5">12.0 &ndash; 22.2 lbs</td>
                <td className="p-3.5 font-semibold text-teal-800">15 lbs</td>
                <td className="p-3.5">48&times;72&Prime; or 48&times;78&Prime;</td>
                <td className="p-3.5">Core adult benchmark; stays within 15 lb home washer cap</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">190 &ndash; 235 lbs</td>
                <td className="p-3.5">15.2 &ndash; 28.2 lbs</td>
                <td className="p-3.5 font-semibold text-teal-800">20 lbs</td>
                <td className="p-3.5">48&times;78&Prime; or 60&times;80&Prime;</td>
                <td className="p-3.5">Keep edges inside Queen/King top surface; pair with duvet cover</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">240 &ndash; 280+ lbs</td>
                <td className="p-3.5">19.2 &ndash; 33.6 lbs</td>
                <td className="p-3.5 font-semibold text-teal-800">25 lbs (or 20 lbs side)</td>
                <td className="p-3.5">60&times;80&Prime; Top-of-Bed</td>
                <td className="p-3.5">Step down to 20 lbs if sensitive at outer hips or ankles</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Thermal Breathability, Laundering & Illustrative Cost Matrix */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Cooling Shell Fabrics, Washer Limits &amp; Illustrative Architecture Comparison
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Because downward pressure eliminates the air gap normally trapped beneath a loose top sheet, shell vapor permeability determines whether sweat evaporates or condenses. The <strong>illustrative example</strong> below compares four 15 lb single-sleeper constructions across airflow, pocket design, care logistics, and typical retail pricing:
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">15 lb Architecture (Illustrative)</th>
                <th className="p-3.5">Airflow &amp; Cooling</th>
                <th className="p-3.5">Baffle / Fill Spec</th>
                <th className="p-3.5">Wash &amp; Care Logistics</th>
                <th className="p-3.5">Illustrative Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Hand-Knitted Chunky Cotton</td>
                <td className="p-3.5">Highest (open airflow gaps)</td>
                <td className="p-3.5">Zero pockets; braided cotton yarn</td>
                <td className="p-3.5">Cold mesh-bag gentle; dry flat only</td>
                <td className="p-3.5">$110 &ndash; $210</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Bamboo Viscose + Glass Beads</td>
                <td className="p-3.5">High (cool hand + moisture wick)</td>
                <td className="p-3.5">4&times;4&Prime; grid; 0.8&ndash;1.0 mm glass beads</td>
                <td className="p-3.5">Cold gentle &le;15 lbs or washable cover</td>
                <td className="p-3.5">$55 &ndash; $115</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Cotton Percale + Duvet Cover</td>
                <td className="p-3.5">Moderate-High (crisp plain weave)</td>
                <td className="p-3.5">4&times;4&Prime; glass-bead core + 8/12 ties</td>
                <td className="p-3.5">Easiest (launder 1.5 lb cover weekly)</td>
                <td className="p-3.5">$65 &ndash; $130</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Polyester Minky + Poly-Pellets</td>
                <td className="p-3.5">Low (warm winter plush)</td>
                <td className="p-3.5">6&times;6&Prime; grid; plastic + poly batting</td>
                <td className="p-3.5">Low heat only (pellet warping risk)</td>
                <td className="p-3.5">$40 &ndash; $75</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-base font-extrabold text-slate-900">5 Pre-Purchase Verification &amp; Laundering Steps</h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li><strong>Confirm 4&times;4&Prime; or 5&times;5&Prime; stitched baffles:</strong> Tighter lock-stitched squares with double-needle perimeter tape prevent micro-glass beads from pooling in bottom corners compared with wide 6&times;6&Prime; pockets.</li>
            <li><strong>Check internal fiberfill disclosures:</strong> Verify &ldquo;cooling bamboo&rdquo; or cotton percale bead blankets use thin woven cotton inner liners rather than thick synthetic polyester batting around the glass spheres.</li>
            <li><strong>Look for 8-point to 12-point duvet tie loops:</strong> Four corner ties alone let a 15&ndash;25 lb insert bunch at the foot of the cover; side-seam anchor loops keep mass evenly tensioned.</li>
            <li><strong>Respect home washer drum ratings:</strong> Residential front-loaders typically handle up to 12&ndash;15 lbs on low-spin gentle cycles; for 20&ndash;25 lb blankets, use a removable washable cover or a commercial front-loader ($6&ndash;$10 illustrative cycle).</li>
            <li><strong>Air-dry knitted cotton flat:</strong> Never hang a wet chunky cotton blanket vertically—water-saturated yarn stretches open loops permanently out of shape.</li>
          </ol>
        </div>
      </section>

      {/* Dark Gradient Promo Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950 text-white rounded-2xl p-6 sm:p-8 space-y-4 shadow-md">
        <p className="text-xs font-extrabold uppercase tracking-wider text-teal-300">Weighted Blanket Specialist Storefront</p>
        <h2 className="text-xl sm:text-2xl font-black">
          Compare Cooling Bamboo, Cotton Grid &amp; Hand-Knitted Weighted Blankets at YNM
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
          Inspect tight micro-glass bead pocket specifications, breathable 300-thread-count bamboo viscose shells, chunky hand-knitted cotton weaves, and multi-tie duvet sets across single-sleeper sizes:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://pboost.me/NdqkfwF4"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#14b8a6", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold hover:opacity-95 transition"
          >
            <span>Explore Cooling Bamboo &amp; Cotton Weighted Blankets at YNM</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://bbux.me/J9xyZC8b1"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#334155", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Compare Knitted &amp; Duvet Weighted Blanket Sizes (YNM)</span>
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
            <span>Should I round up or round down when between weighted blanket tiers?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Round down to the lower standard tier—especially for side sleepers or anyone new to Deep Pressure Stimulation (DPS). A 140 lb adult whose 10% target is 14 lbs generally sleeps more comfortably under a 12 lb throw than a 15 lb blanket.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Why size a weighted blanket to the sleeper instead of a Queen or King bed?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Traditional comforters drape 10 to 14 inches over bed rails because down weighs under 5 lbs. On a 15 to 25 lb weighted blanket, overhang pulls off the mattress edge by gravity, concentrating ankle drag and sliding onto the floor overnight.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Which sleeps cooler: bamboo micro-glass bead blankets or chunky hand-knitted cotton?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Hand-knitted chunky cotton sleeps coolest because 100% of its weight comes from dense organic cotton yarn with open airflow gaps and zero internal pockets. Among quilted bead blankets, bamboo viscose or cotton percale shells sleep far cooler than polyester minky plush.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>How do micro-glass beads compare to plastic poly-pellets?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Micro-glass beads (0.8 to 1.0 mm) have over twice the specific gravity of plastic poly-pellets, creating thinner, quieter, smoother 4x4-inch or 5x5-inch stitched baffle pockets without plastic rustle or washer warping.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Who should avoid using a weighted blanket for safety reasons?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Weighted blankets are unsafe for infants, toddlers, or anyone unable to lift the blanket independently. Adults with untreated sleep apnea, severe asthma, COPD, claustrophobia, or diabetic neuropathy should consult a physician before use.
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
            href="/reviews/percale-vs-sateen-vs-bamboo-sheets-guide"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Bedding &amp; Textiles</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Percale vs Sateen vs Bamboo Sheets: Thread Count &amp; GSM Guide &rarr;
            </p>
          </Link>
          <Link
            href="/reviews/hybrid-vs-memory-foam-mattress-guide"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Sleep &amp; Mattresses</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Hybrid vs All-Foam Mattresses: Coil Gauge &amp; PCF Density Guide &rarr;
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
