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
  Sun,
} from "lucide-react";
import { SunProtectionCostCalculator } from "./SunProtectionCostCalculator";

export const metadata: Metadata = {
  title: "UPF 50+ Sun Shirts vs SPF 50 Sunscreen: UV & Cost Calculator",
  description:
    "Compare AATCC 183 UPF 50+ UV clothing (98% UVA/UVB block) against FDA 2 mg/cm2 SPF 50 sunscreen application math and 3-year outdoor reapplication costs.",
  alternates: {
    canonical:
      "https://www.glowlifefocus.com/reviews/upf-50-sun-shirt-vs-spf-sunscreen-uv-guide",
  },
};

const sunSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "UPF 50+ Sun Clothing vs SPF 50 Sunscreen: AATCC 183 UV Transmission & Reapplication Cost Calculator",
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    author: { "@type": "Organization", name: "GlowLifeFocus Editorial Research" },
    publisher: { "@type": "Organization", name: "GlowLifeFocus" },
    mainEntityOfPage:
      "https://www.glowlifefocus.com/reviews/upf-50-sun-shirt-vs-spf-sunscreen-uv-guide",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "FDA 2.0 mg/cm² Sunscreen Dose & 3-Year UPF Cost Calculator",
    applicationCategory: "HealthApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the difference between UPF 50+ on clothing and SPF 50 on sunscreen?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "UPF (Ultraviolet Protection Factor) measures both UVB (280–315 nm) and UVA (315–400 nm) transmittance through fabric using a spectrophotometer under AATCC Test Method 183; UPF 50+ transmits 2% or less of erythemally weighted UV rays, blocking at least 98%. SPF (Sun Protection Factor) primarily indexes UVB sunburn protection on skin assuming a strict 2.0 mg/cm² film density and requires separate Broad Spectrum critical-wavelength testing to confirm UVA coverage.",
        },
      },
      {
        "@type": "Question",
        name: "Does a UPF 50+ sun shirt lose UV protection when wet from sweat or swimming?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tightly knit high-denier polyester and nylon shirts incorporating yarn-extruded titanium dioxide (TiO2) dulling delustrants continue reflecting and scattering broadband UVA and UVB even when damp. By contrast, loose-weave bleached white cotton tees measure roughly UPF 5 to 7 when dry and lose further UV resistance when wet or stretched tight because water fills fiber air gaps and increases optical transmission.",
        },
      },
      {
        "@type": "Question",
        name: "How much SPF 50 sunscreen is required per full-body coat under FDA testing rules?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "FDA over-the-counter sunscreen monographs test SPF at exactly 2.0 mg/cm², equal to roughly 1.0 fluid ounce (30 mL, or one full shot glass) per adult full-body application, reapplied at least every 2 hours or every 40 to 80 minutes when swimming or sweating. Wearing a long-sleeve UPF 50+ shirt trims lotion coverage to roughly 0.2 fluid ounce per coat across exposed face, neck, ears, and hands.",
        },
      },
      {
        "@type": "Question",
        name: "Can UPF 50+ UV protection wash out of sun hoodies and leggings over time?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Durability depends on how UV attenuation is engineered. Polyester and nylon filaments extruded with internal TiO2 delustrants retain UV blocking across dozens of cold washes until physical abrasion thins the knit, whereas cotton or rayon blends treated with topical chemical UV-absorber dips can lose protection after 20 to 40 launderings unless verified under ASTM D6544 wash-aging protocols.",
        },
      },
    ],
  },
];

export default function UpfSunShirtVsSpfGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-slate-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sunSchema) }}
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
            UPF 50+ Sun Clothing vs SPF 50 Sunscreen Guide
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="w-3.5 h-3.5" /> Last updated: November 25, 2026
        </span>
      </nav>

      <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-600 leading-relaxed">
        <strong>FTC Affiliate &amp; Informational Disclosure:</strong> GlowLifeFocus earns commissions from qualifying purchases through sponsored merchant links on this page at zero extra cost to you. Standards data (AATCC 183, ASTM D6603, FDA OTC monographs) are for educational comparison and do not replace medical advice.
      </div>

      {/* Hero Verdict Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 card-accent-eyewear">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
            <Sun className="w-3.5 h-3.5" /> Sun Safety &amp; Outdoor Apparel
          </span>
          <span className="text-xs font-extrabold uppercase tracking-wider bg-slate-900 text-teal-300 px-2.5 py-1 rounded-md">
            AATCC 183 &middot; 2 MG/CM&sup2; RULE
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
          UPF 50+ Sun Clothing vs SPF 50 Sunscreen: AATCC 183 UV Transmission &amp; Reapplication Cost Calculator
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Outdoor buyers often assume <strong>SPF 50</strong> lotion and a <strong>UPF 50+</strong> sun hoodie deliver identical protection. In optical physics and field dermatology, they behave very differently. An <strong>AATCC Test Method 183</strong> UPF 50+ textile blocks &ge;98% of broadband UVA (315&ndash;400 nm) and UVB (280&ndash;315 nm) rays all day without reapplication. Conversely, an FDA-monograph SPF 50 sunscreen hits its labeled rating only at <strong>2.0 mg/cm&sup2; (~1.0 fl oz / 30 mL per full adult body coat)</strong>, reapplied every 2 hours—or every 40 to 80 minutes when swimming or sweating.
        </p>

        <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-1.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-950">
            Quick Engineering Verdict
          </p>
          <p className="text-sm text-slate-800 leading-relaxed">
            Combine both into a <strong>hybrid barrier</strong>: cover large torso, shoulder, arm, and leg surface areas with <strong>yarn-extruded UPF 50+ polyester or nylon layers</strong> to eliminate thin-coat dosing errors and cut sunscreen volume by ~80%, then apply a full 2.0 mg/cm&sup2; coat of <strong>Broad Spectrum SPF 50 (~0.2 fl oz)</strong> to exposed face, ears, neck borders, and hands.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://pboost.me/IcOI1xD"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0d9488", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-95 transition"
          >
            <span>Explore UPF 50+ Sun Shirts, Hoodies &amp; Leggings at Baleaf Sports</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://bbux.me/V9xy4LDav"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0f172a", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Compare Lightweight Hiking &amp; Swim UV Gear (Baleaf Official)</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <SunProtectionCostCalculator />

      {/* 2-Column Pros & Trade-Offs */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-emerald-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" /> UPF 50+ Technical Apparel Advantages
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li>
              <strong>Broadband UVA + UVB physical block:</strong> Spectrophotometer testing spans 280&ndash;400 nm, stopping deep-penetrating UVA1 wavelengths alongside burning UVB rays at &le;2% transmittance.
            </li>
            <li>
              <strong>Zero thin-film dosing error:</strong> Fabric cannot be under-applied at 0.6 mg/cm&sup2; or missed across hard-to-reach mid-back and posterior shoulder zones.
            </li>
            <li>
              <strong>Sweat and friction stability:</strong> Synthetic UV knits do not emulsify into stinging eye runoff or rub off onto backpack shoulder straps during steep climbs.
            </li>
            <li>
              <strong>80% lower annual lotion spend:</strong> Covering the trunk and arms drops compliant sunscreen use from ~1.0 fl oz per coat to ~0.2 fl oz for face, neck, and hands.
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-rose-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-rose-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" /> Trade-Offs &amp; Textile Traps to Watch
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li>
              <strong>Exposed borders still require lotion:</strong> Nose bridges, cheekbones, lips, ear rims, collar openings, and dorsal hands still need scheduled SPF 30&ndash;50 reapplication.
            </li>
            <li>
              <strong>White cotton tee misconception:</strong> Standard bleached white cotton T-shirts rate only ~UPF 5&ndash;7 dry (14%&ndash;20% UV transmitted) and drop further when wet.
            </li>
            <li>
              <strong>Skin-tight sizing opens knit pores:</strong> Excess mechanical stretch across deltoids and elbows pulls loops apart, increasing direct pinhole UV transmission.
            </li>
            <li>
              <strong>Wash-out chemical finishes vs yarn physics:</strong> Rayon or cotton tees dipped in topical UV absorbers fade across 20&ndash;30 washes, unlike inherent TiO&sub2; synthetics.
            </li>
          </ul>
        </div>
      </section>

      {/* Technical Section 1: Standards & Dosing Physics */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-teal-600" /> AATCC Test Method 183 vs FDA 2.0 mg/cm&sup2; Sunscreen Physics
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Comparing clothing and sunscreen accurately requires examining how laboratories assign <strong>UPF</strong> and <strong>SPF</strong> values: one is a spectrophotometer fabric transmittance ratio; the other is an erythema timing test on human skin at fixed thickness.
        </p>

        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            1. AATCC 183 Spectrophotometer Transmittance &amp; ASTM D6603 Labeling
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            <strong>AATCC Test Method 183</strong> directs calibrated UV radiation across fabric specimens from <strong>280 nm to 400 nm</strong>, capturing straight-through and scattered photons across both UVB (280&ndash;315 nm) and UVA (315&ndash;400 nm) weighted by the CIE erythemal spectrum. <strong>UPF 50</strong> certifies that <strong>&le;1/50th (&le;2.0%)</strong> of total erythemally weighted UV radiation passes through the weave, blocking <strong>&ge;98.0%</strong>; fabrics exceeding 50 earn <strong>UPF 50+</strong> under <strong>ASTM D6603</strong>. Rigorous apparel programs also run <strong>ASTM D6544</strong> preconditioning—40 simulated home washes, 100 AATCC Fading Units of xenon sunlight, and chlorinated water exposure—before assigning final UPF labels.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            2. FDA OTC Sunscreen Monographs &amp; The 2.0 mg/cm&sup2; Shot-Glass Rule
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Under FDA Over-the-Counter (OTC) sunscreen monographs, <strong>SPF</strong> primarily indexes <strong>UVB</strong> sunburn delay (with separate critical-wavelength &ge;370 nm testing required for &ldquo;Broad Spectrum&rdquo; UVA claims). Every SPF lab test coats skin at exactly <strong>2.0 mg/cm&sup2;</strong>. Across an adult wearing shorts or swimwear (~15,000 cm&sup2; exposed), 2.0 mg/cm&sup2; demands <strong>~1.0 fl oz (30 mL)—one full shot glass—per single application</strong>, plus mandatory reapplication every 2 hours dry or every 40 to 80 minutes when swimming or sweating.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            3. Why 25%&ndash;50% Real-World Under-Application Collapses Protection
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Published dermatology dosing studies show typical beachgoers and hikers spread only <strong>25% to 50% (0.5&ndash;1.0 mg/cm&sup2;)</strong> of the 2.0 mg/cm&sup2; lab thickness. Because human stratum corneum has microscopic peaks and valleys, a thin coat pools in furrows while leaving epidermal ridges barely covered; once sweat and pack-strap friction disrupt that thin film, real-world UVB/UVA protection of an SPF 50 lotion drops sharply.
          </p>
        </div>
      </section>

      {/* Light-Bar Mid-Article CTA */}
      <a
        href="https://pboost.me/IcOI1xD"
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
              Comparing breathable thumbhole sun hoodies, rashguards &amp; UPF 50+ trail layers?
            </p>
            <p className="text-xs text-teal-800/80">
              Explore UPF 50+ Sun Shirts, Hoodies &amp; Leggings at Baleaf Sports for trail, water, and swim wear
            </p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-teal-700 shrink-0 group-hover:translate-x-1 transition-transform" />
      </a>

      {/* Technical Section 2: Fiber Physics + Comparison Table */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Fiber &amp; Weave Physics: TiO&sub2; Synthetics vs Bleached Cotton vs SPF 50 Lotion
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Textile UV resistance comes from <strong>knit cover factor</strong> (minimizing open pinholes between yarns) and <strong>fiber chemistry</strong>. Technical UPF 50+ sun shirts use tightly knit high-denier <strong>polyester and nylon</strong> extruded with microscopic <strong>titanium dioxide (TiO&sub2;)</strong> dulling delustrants inside the polymer filament. Polyester&apos;s aromatic rings absorb UVB while embedded TiO&sub2; scatters broadband UVA and UVB even when damp from sweat or ocean spray. Conversely, a loose-weave <strong>bleached white cotton tee (~UPF 5&ndash;7 dry)</strong> lacks natural lignins after bleaching and loses even more UV resistance when wet or stretched tight because water (refractive index ~1.33) replaces air (~1.00) between staple fibers, causing optical clearing.
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Engineering Metric</th>
                <th className="p-3.5">UPF 50+ TiO&sub2; Polyester / Nylon</th>
                <th className="p-3.5">Bleached White Cotton Tee</th>
                <th className="p-3.5">Broad Spectrum SPF 50 Lotion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Primary Standard</td>
                <td className="p-3.5">AATCC 183 + ASTM D6603 / D6544</td>
                <td className="p-3.5">Unrated everyday staple knit</td>
                <td className="p-3.5">FDA OTC Monograph (2.0 mg/cm&sup2;)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">UV Transmission</td>
                <td className="p-3.5">&le;2.0% (&ge;98% UVA + UVB blocked)</td>
                <td className="p-3.5">~14%&ndash;20% dry (~UPF 5&ndash;7)</td>
                <td className="p-3.5">~2% UVB only at full 2.0 mg/cm&sup2; coat</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Wet &amp; Sweat Stability</td>
                <td className="p-3.5">High; TiO&sub2; filaments keep scattering</td>
                <td className="p-3.5">Poor; optical clearing raises UV pass</td>
                <td className="p-3.5">40&ndash;80 min max if water-resistant</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Reapplication Rule</td>
                <td className="p-3.5">None while worn; zero field drift</td>
                <td className="p-3.5">Insufficient standalone barrier</td>
                <td className="p-3.5">Every 2 hrs dry; 40&ndash;80 min wet/sweat</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Service Lifespan</td>
                <td className="p-3.5">Multi-season until knit thins</td>
                <td className="p-3.5">Stretches looser with laundering</td>
                <td className="p-3.5">3-yr FDA expiry; heat-sensitive</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Technical Section 3: Worked 3-Year Cost Model + Verification Checklist */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Worked 3-Year Cost Model (Illustrative Example: 60 Sun Days/Yr &times; 4 Hours)
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Consider an <strong>illustrative example</strong> for a hiker, paddler, golfer, or angler logging <strong>60 outdoor days per year at 4 hours per outing</strong> (2 coats/day = 120 coats/year, or 360 coats over 3 years). Using illustrative pricing of <strong>$14 per 5 fl oz SPF 50 bottle</strong> and <strong>$28 per rotational UPF 50+ shirt</strong> ($56 for two shirts):
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Protection Strategy (Illustrative)</th>
                <th className="p-3.5">Dose / Coat</th>
                <th className="p-3.5">Annual Lotion</th>
                <th className="p-3.5">3-Yr 5 oz Bottles</th>
                <th className="p-3.5">3-Yr Total Spend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">
                  Lotion Only — Compliant 2.0 mg/cm&sup2; Dose
                </td>
                <td className="p-3.5">1.0 fl oz</td>
                <td className="p-3.5">120 fl oz / yr</td>
                <td className="p-3.5">72 bottles</td>
                <td className="p-3.5 font-bold text-slate-900">$1,008</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">
                  Lotion Only — Typical 35% Thin-Coat Habit
                </td>
                <td className="p-3.5">0.35 fl oz</td>
                <td className="p-3.5">42 fl oz / yr</td>
                <td className="p-3.5">26 bottles</td>
                <td className="p-3.5 text-amber-800 font-semibold">
                  $364 (sharp UV drop-off)
                </td>
              </tr>
              <tr className="bg-teal-50/50">
                <td className="p-3.5 font-bold text-teal-950">
                  2 UPF 50+ Shirts ($56) + Face/Hands SPF 50
                </td>
                <td className="p-3.5">0.20 fl oz</td>
                <td className="p-3.5">24 fl oz / yr</td>
                <td className="p-3.5">15 bottles</td>
                <td className="p-3.5 font-extrabold text-teal-900">
                  $266 (saves $742)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-base font-extrabold text-slate-900">
            4-Step Pre-Purchase Garment &amp; Care Verification Checklist
          </h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              <strong>Check fiber tags for inherent polyester or nylon knits:</strong> Favor 88%&ndash;100% high-denier polyester or nylon interlock weaves citing AATCC 183 / ASTM D6603 over lightweight rayon/cotton tees dipped in temporary UV finishes.
            </li>
            <li>
              <strong>Pick an articulated relaxed fit for trail heat:</strong> Slight drape over shoulders and elbows prevents spandex stretch from widening knit pores while improving convective airflow (save snug compression tricot for heavier-GSM swim rashguards).
            </li>
            <li>
              <strong>Add scuba hoods and thumbhole cuffs around water or alpine glare:</strong> Integrated hoods and wrist thumb loops shield the lateral neck, ears, and dorsal hands where reflected UV strikes from below.
            </li>
            <li>
              <strong>Wash cold without liquid fabric softeners:</strong> Waxy softeners clog hydrophobic moisture-wicking channels, and high dryer heat degrades elastane recovery threads that keep knit loops tight.
            </li>
          </ol>
        </div>
      </section>

      {/* Dark Gradient Promo Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950 text-white rounded-2xl p-6 sm:p-8 space-y-4 shadow-md">
        <p className="text-xs font-extrabold uppercase tracking-wider text-teal-300">
          Outdoor &amp; Swim UV Apparel Storefront
        </p>
        <h2 className="text-xl sm:text-2xl font-black">
          Compare UPF 50+ Sun Hoodies, Rashguards &amp; Trail Layers at Baleaf Sports
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
          Inspect thumbhole fishing hoodies, quick-dry trail shirts, swim rashguards, and UPF 50+ leggings on the official store:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://pboost.me/IcOI1xD"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#14b8a6", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold hover:opacity-95 transition"
          >
            <span>Explore UPF 50+ Sun Shirts, Hoodies &amp; Leggings at Baleaf Sports</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://bbux.me/V9xy4LDav"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#334155", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Compare Lightweight Hiking &amp; Swim UV Gear (Baleaf Official)</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Collapsible FAQs */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-teal-600" /> Frequently Asked Questions
        </h2>

        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>
              What is the difference between UPF 50+ on clothing and SPF 50 on sunscreen?
            </span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            UPF (Ultraviolet Protection Factor) measures both UVB (280–315 nm) and UVA (315–400 nm) transmittance through fabric using a spectrophotometer under AATCC Test Method 183; UPF 50+ transmits 2% or less of erythemally weighted UV rays, blocking at least 98%. SPF (Sun Protection Factor) primarily indexes UVB sunburn protection on skin assuming a strict 2.0 mg/cm² film density and requires separate Broad Spectrum critical-wavelength testing to confirm UVA coverage.
          </p>
        </details>

        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>
              Does a UPF 50+ sun shirt lose UV protection when wet from sweat or swimming?
            </span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Tightly knit high-denier polyester and nylon shirts incorporating yarn-extruded titanium dioxide (TiO2) dulling delustrants continue reflecting and scattering broadband UVA and UVB even when damp. By contrast, loose-weave bleached white cotton tees measure roughly UPF 5 to 7 when dry and lose further UV resistance when wet or stretched tight because water fills fiber air gaps and increases optical transmission.
          </p>
        </details>

        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>
              How much SPF 50 sunscreen is required per full-body coat under FDA testing rules?
            </span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            FDA over-the-counter sunscreen monographs test SPF at exactly 2.0 mg/cm², equal to roughly 1.0 fluid ounce (30 mL, or one full shot glass) per adult full-body application, reapplied at least every 2 hours or every 40 to 80 minutes when swimming or sweating. Wearing a long-sleeve UPF 50+ shirt trims lotion coverage to roughly 0.2 fluid ounce per coat across exposed face, neck, ears, and hands.
          </p>
        </details>

        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>
              Can UPF 50+ UV protection wash out of sun hoodies and leggings over time?
            </span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Durability depends on how UV attenuation is engineered. Polyester and nylon filaments extruded with internal TiO2 delustrants retain UV blocking across dozens of cold washes until physical abrasion thins the knit, whereas cotton or rayon blends treated with topical chemical UV-absorber dips can lose protection after 20 to 40 launderings unless verified under ASTM D6544 wash-aging protocols.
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
            href="/reviews/polarized-vs-non-polarized-sunglasses-guide"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">UV Eye Protection</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Polarized vs Non-Polarized Sunglasses: VLT% &amp; Lens Guide &rarr;
            </p>
          </Link>
          <Link
            href="/reviews/daily-skincare-ingredient-checker"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Skincare Science</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Daily Skincare Active Layering &amp; pH Compatibility Checker &rarr;
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
