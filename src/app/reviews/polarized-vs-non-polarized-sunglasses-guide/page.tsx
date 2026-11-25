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
import { SunglassesLensSelector } from "./SunglassesLensSelector";

export const metadata: Metadata = {
  title: "Polarized vs Non-Polarized Sunglasses: VLT% & Lens Guide",
  description:
    "Compare polarized vs non-polarized lenses by VLT% light transmission, crystal glass vs nylon optics, LCD visibility, and Ray-Ban vs Revo warranty terms.",
  alternates: {
    canonical: "https://www.glowlifefocus.com/reviews/polarized-vs-non-polarized-sunglasses-guide",
  },
};

const eyewearSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Polarized vs Non-Polarized Sunglasses: VLT%, Lens Substrates & Warranty Comparison",
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    author: { "@type": "Organization", name: "GlowLifeFocus Editorial Research" },
    publisher: { "@type": "Organization", name: "GlowLifeFocus" },
    mainEntityOfPage: "https://www.glowlifefocus.com/reviews/polarized-vs-non-polarized-sunglasses-guide",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Sunglasses VLT% & Polarization Activity Selector",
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
        name: "Does polarization provide higher UV protection than non-polarized sunglasses?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Polarization and UV protection are independent optical properties. Polarization filters horizontally reflected visible glare, whereas UV400 coatings or inherent polycarbonate substrates block ultraviolet wavelengths. Non-polarized UV400 lenses block UV just as effectively without altering LCD screen visibility.",
        },
      },
      {
        "@type": "Question",
        name: "When are non-polarized sunglasses safer or more practical than polarized lenses?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Aircraft pilots, downhill skiers spotting sheer ice patches, and drivers relying on polarized automotive head-up displays (HUDs) or older outdoor fuel-pump LCD screens often prefer non-polarized lenses because cross-polarized filters can dim or black out LCD readouts at certain head tilt angles.",
        },
      },
      {
        "@type": "Question",
        name: "What does 15% VLT mean on sunglasses like classic G-15 lenses?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Visible Light Transmission (VLT) measures the percentage of visible light reaching your eye through the lens. A 15% VLT Category 3 lens blocks 85% of visible brightness and transmits 15%, making it an all-around bright-daylight tint.",
        },
      },
      {
        "@type": "Question",
        name: "Do Revo or Ray-Ban warranties cover scratched sunglass lenses?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Standard 2-year / 24-month limited warranties from both Revo and Ray-Ban cover manufacturing defects in materials and workmanship only, excluding accidental drops and normal lens scratches. Revo offers an optional paid Revo Care+ protection plan at purchase for fixed-fee replacement coverage.",
        },
      },
    ],
  },
];

export default function SunglassesGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-slate-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eyewearSchema) }}
      />

      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Link href="/" className="hover:text-teal-700 font-medium">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Polarized vs Non-Polarized Sunglasses Guide</span>
        </div>
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="w-3.5 h-3.5" /> Last updated: November 25, 2026
        </span>
      </nav>

      <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-600 leading-relaxed">
        <strong>FTC Affiliate &amp; Informational Disclosure:</strong> GlowLifeFocus earns commissions from qualifying purchases through sponsored merchant links on this page at zero additional cost to you. Brand warranty terms and retail price ranges below reflect published brand policies as of late 2026; verify current model coverage at checkout.
      </div>

      {/* Hero Verdict Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 card-accent-eyewear">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
            <Sun className="w-3.5 h-3.5" /> Optical Specs &amp; Outdoor Gear
          </span>
          <span className="text-xs font-extrabold uppercase tracking-wider bg-slate-900 text-teal-300 px-2.5 py-1 rounded-md">
            VLT% &middot; Abbe Clarity &middot; Warranties
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
          Polarized vs Non-Polarized Sunglasses: VLT%, Lens Materials &amp; Real Warranty Rules
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Paying an extra $50 to $120 for polarized lenses is worth every dollar on open water or sun-baked highway asphalt—yet that exact same polarizing film can obscure automotive head-up displays (HUDs), aircraft cockpit screens, and icy ski patches. Beyond polarization, optical sharpness and long-term scratch survival depend on <strong>substrate material (mineral crystal glass vs nylon/polyamide vs polycarbonate)</strong>, <strong>Visible Light Transmission (VLT%)</strong>, and <strong>backside anti-reflective (AR) coatings</strong>.
        </p>

        <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-1.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-950">Quick Optical Verdict</p>
          <p className="text-sm text-slate-800 leading-relaxed">
            Choose <strong>polarized lenses (10%–16% VLT)</strong> with backside AR coating for fishing, boating, beach glare, and bright highway driving. Choose <strong>non-polarized UV400 lenses</strong> if you fly, ski variable alpine ice, or rely on polarized vehicle HUDs and outdoor digital meters.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://bbux.me/c9xCK5Aw"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0d9488", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-95 transition"
          >
            <span>Explore Multi-Layer Polarized Sunglasses at Revo</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <SunglassesLensSelector />

      {/* Pros & Cons Card */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-emerald-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Where Polarized Lenses Excel
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li><strong>Eliminates blinding horizontal surface glare:</strong> Vertically aligned chemical filters absorb intense glare bouncing off flat water, wet pavement, car hoods, and sand.</li>
            <li><strong>Sub-surface water visibility:</strong> Cuts sky reflection off lakes and coastal flats so boaters and anglers spot submerged rocks, sandbars, and fish structure.</li>
            <li><strong>Reduced squinting fatigue on long drives:</strong> Removing white veil glare restores true road-marking contrast during multi-hour summer highway commutes.</li>
            <li><strong>Pairs cleanly with backside AR coatings:</strong> Multi-layer anti-reflective inner coatings prevent sunlight sneaking behind the frame from bouncing back into your pupil.</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-rose-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-rose-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" /> When Non-Polarized Optics Win
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li><strong>Zero LCD &amp; HUD blackout angles:</strong> Polarized sunglasses rotated 45–90 degrees against polarized screens can dim or black out phone displays, boat sonar, EV dashboards, and cockpit panels.</li>
            <li><strong>Preserves alpine ice-patch sheen:</strong> Downhill skiers and mountaineers rely on specular glare cues to distinguish grippy packed snow from slick sheet ice.</li>
            <li><strong>No laminated film delamination risk:</strong> Cheap surface-glued polarizing films can peel at lens edges after repeated saltwater, sunscreen, or hot dashboard exposure.</li>
            <li><strong>Identical UV400 eye safety at lower cost:</strong> Non-polarized UV400 lenses deliver full ultraviolet protection without paying for a polarizing wafer you may not need.</li>
          </ul>
        </div>
      </section>

      {/* Section 1: Lens Substrates & Abbe Value */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-amber-600" /> Lens Substrate Physics: Crystal Glass vs Nylon vs Polycarbonate
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Two pairs of sunglasses with identical 15% VLT grey tints can look dramatically different in edge-to-edge crispness and feel twice as heavy on the bridge of your nose. Optical engineers evaluate sunglass lenses by <strong>Abbe number</strong> (chromatic dispersion—higher numbers mean less color fringing at the periphery), <strong>scratch hardness</strong>, and <strong>impact resistance</strong>:
        </p>

        <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 mb-1">
              1. Mineral Crystal Glass (Highest Clarity &amp; Scratch Resistance)
            </h3>
            <p>
              Mineral glass delivers the highest optical Abbe clarity (~58–59) and natural hardness against sand or shirt-wipe micro-scratches. Classic icons such as Ray-Ban&apos;s traditional green-grey G-15 lens (~15% light transmission, offered in both classic non-polarized and G-15 Polarized versions) use crystal glass for crisp distortion-free optics. The trade-offs are noticeably heavier nose-pad weight and lower shatter resistance under high-velocity sports impacts compared to polymers.
            </p>
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 mb-1">
              2. High-Contrast Nylon / Polyamide (Lightweight + High Optical Clarity)
            </h3>
            <p>
              Optical-grade nylon (polyamide) bridges the gap between glass and polycarbonate—offering featherlight comfort, strong flexibility for rimless or sport wrap frames, and a respectable Abbe value (~45–52) with minimal rainbow stress patterns around frame screws.
            </p>
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 mb-1">
              3. Polycarbonate (Maximum Shatter Safety, Needs Hard Coating)
            </h3>
            <p>
              Polycarbonate naturally blocks UV wavelengths within the monomer itself and resists high-velocity stone or ball impacts, making it standard for cycling, trail running, and safety eyewear. However, raw polycarbonate is soft and carries a lower Abbe number (~30), so quality frames apply multi-layer hard-coat, hydrophobic (water-shedding), and oleophobic (fingerprint-resistant) treatments.
            </p>
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 mb-1">
              4. Backside Anti-Reflective (AR) vs Front Dielectric Mirror Stack
            </h3>
            <p>
              Dark sunglass tints dilate your pupils behind the frame. Without an inner <strong>backside anti-reflective (AR) coating</strong>, afternoon sun hitting your temple from behind reflects off the inside of the dark lens straight into your dilated eye—creating distracting ghost reflections of your own eyelashes and cheekbones. Premium marine and driving frames combine a multi-layer front dielectric mirror (which reflects selective infrared and visible glare before it heats the lens) with a 5-to-6-layer backside AR stack so peripheral stray light passes cleanly outward rather than bouncing into your line of sight.
            </p>
          </div>
        </div>
      </section>

      {/* Light-Bar CTA */}
      <a
        href="https://bbux.me/c9xCK5Aw"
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
              Comparing multi-layer NASA-inspired mirror coatings &amp; sport polarized frames?
            </p>
            <p className="text-xs text-teal-800/80">
              Browse crystal glass, nylon, and entry NRGY polarized collections direct at Revo
            </p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-teal-700 shrink-0 group-hover:translate-x-1 transition-transform" />
      </a>

      {/* Section 2: VLT% Category & Brand Warranty Comparison Tables */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          VLT% Filter Categories &amp; Published Brand Warranty Comparison
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          International sunglass standards group lenses from Category 0 (clear/indoor) to Category 4 (glacier mountaineering—illegal for road driving). Most everyday sunglasses sit in <strong>Category 3 (8%–18% VLT)</strong>:
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Filter Category</th>
                <th className="p-3.5">VLT% Range</th>
                <th className="p-3.5">Best Base Tints</th>
                <th className="p-3.5">Target Lighting &amp; Safety Rules</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Category 1 – 2</td>
                <td className="p-3.5">18% – 80% VLT</td>
                <td className="p-3.5">Amber, Rose, Copper</td>
                <td className="p-3.5">Overcast days, forest trails, dawn/dusk golf contrast</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Category 3 (Standard)</td>
                <td className="p-3.5">8% – 18% VLT</td>
                <td className="p-3.5">Grey, Green-Grey (G-15), Brown</td>
                <td className="p-3.5">Bright highway driving, beach, boating &amp; daily wear</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Category 4 (Alpine)</td>
                <td className="p-3.5">3% – 8% VLT</td>
                <td className="p-3.5">Dark Smoke / Heavy Mirror</td>
                <td className="p-3.5">High-altitude glaciers only — unsafe &amp; prohibited for driving</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-base sm:text-lg font-extrabold text-slate-900 pt-3">
          Published Brand Policy Snapshot: Revo vs Ray-Ban (As of Late 2026)
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          One of the costliest misconceptions in premium eyewear is assuming $200+ sunglasses carry an unconditional &ldquo;lifetime scratch warranty.&rdquo; Published policies from heritage optical brands draw a strict line between factory defects and everyday wear:
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Policy / Spec</th>
                <th className="p-3.5">Revo</th>
                <th className="p-3.5">Ray-Ban</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Brand Heritage</td>
                <td className="p-3.5">Founded 1985 by optical engineer Dr. Mitch Ruda</td>
                <td className="p-3.5">Classic aviation &amp; Wayfarer optical heritage</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Standard Warranty</td>
                <td className="p-3.5">2-year limited (materials/workmanship defects only)</td>
                <td className="p-3.5">24-month manufacturing defect coverage (12 mo on Meta smart glasses)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Scratch &amp; Accident Protection</td>
                <td className="p-3.5">Excluded from standard warranty; optional paid Revo Care+ (~$59 fixed-fee replacement within 2 yrs)</td>
                <td className="p-3.5">Lens scratches &amp; accidental breakage excluded; paid after-sales replacement parts portal</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Notable Lens Tech</td>
                <td className="p-3.5">Light Management System multi-layer polarized mirrors</td>
                <td className="p-3.5">Classic G-15 (~15% VLT glass) &amp; Chromance 6-layer AR polarized</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Published Price Bands</td>
                <td className="p-3.5">NRGY line from ~$59; core polarized ~$200–$400+</td>
                <td className="p-3.5">Wayfarer &amp; classic icons roughly ~$170–$220+ by lens tier</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-base font-extrabold text-slate-900">4 Frame-Fit &amp; Lens Care Habits That Double Eyewear Lifespan</h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li><strong>Read the 3-number temple stamp (e.g., 52-18-145):</strong> Those millimeters specify lens width (52 mm), nose bridge width (18 mm), and temple arm length (145 mm)—matching an existing comfortable pair avoids cheek-rubbing or temple pinching.</li>
            <li><strong>Never leave coated lenses on a summer car dashboard:</strong> Cabin dashboard temperatures above 150&deg;F expand polymer lenses faster than rigid hard/AR coatings, causing microscopic crazing cracks across the surface.</li>
            <li><strong>Rinse saltwater and sunscreen with fresh water before wiping:</strong> Dry-wiping microscopic salt crystals or avobenzone/zinc sunscreen with a cotton T-shirt grinds fine swirls into mirror coatings.</li>
            <li><strong>Verify encapsulated vs surface-film polarization:</strong> Encapsulated lenses fuse the polarizing filter inside glass or cast nylon layers so coastal humidity cannot delaminate the edge.</li>
          </ol>
        </div>
      </section>

      {/* Dark Promo Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-amber-950 to-slate-950 text-white rounded-2xl p-6 sm:p-8 space-y-4 shadow-md">
        <p className="text-xs font-extrabold uppercase tracking-wider text-teal-300">Official Optical Storefront</p>
        <h2 className="text-xl sm:text-2xl font-black">
          Compare Polarized Crystal Glass, Nylon Sport &amp; NRGY Frames at Revo
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
          Inspect exact temple dimensions (lens-bridge-temple mm), base tint VLT specs, and optional Revo Care+ coverage directly on the official storefront:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://bbux.me/c9xCK5Aw"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#14b8a6", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold hover:opacity-95 transition"
          >
            <span>Shop Polarized Sunglasses Direct at Revo</span>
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
            <span>Does polarization provide higher UV protection than non-polarized sunglasses?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            No. Polarization and UV protection are independent optical properties. Polarization filters horizontally reflected visible glare, whereas UV400 coatings or inherent polycarbonate substrates block ultraviolet wavelengths. Non-polarized UV400 lenses block UV just as effectively without altering LCD screen visibility.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>When are non-polarized sunglasses safer or more practical than polarized lenses?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Aircraft pilots, downhill skiers spotting sheer ice patches, and drivers relying on polarized automotive head-up displays (HUDs) or older outdoor fuel-pump LCD screens often prefer non-polarized lenses because cross-polarized filters can dim or black out LCD readouts at certain head tilt angles.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>What does 15% VLT mean on sunglasses like classic G-15 lenses?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Visible Light Transmission (VLT) measures the percentage of visible light reaching your eye through the lens. A 15% VLT Category 3 lens blocks 85% of visible brightness and transmits 15%, making it an all-around bright-daylight tint.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Do Revo or Ray-Ban warranties cover scratched sunglass lenses?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Standard 2-year / 24-month limited warranties from both Revo and Ray-Ban cover manufacturing defects in materials and workmanship only, excluding accidental drops and normal lens scratches. Revo offers an optional paid Revo Care+ protection plan at purchase for fixed-fee replacement coverage.
          </p>
        </details>
      </section>

      {/* Related Guides */}
      <section className="space-y-4">
        <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-teal-600" /> Related Buying Guides
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/reviews/daily-skincare-ingredient-checker"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Beauty &amp; Sun Care</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Daily Skincare Active Layering &amp; Morning SPF Compatibility Guide &rarr;
            </p>
          </Link>
          <Link
            href="/reviews/family-password-manager-comparison"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Everyday Tech</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Family Password Manager Comparison: Shared Vaults &amp; Emergency Access &rarr;
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
