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
} from "lucide-react";
import { TeaSteepTempCalculator } from "./TeaSteepTempCalculator";

export const metadata: Metadata = {
  title: "Loose-Leaf Tea vs Tea Bags: Steep Temp & Caffeine Calculator",
  description:
    "Dial in exact Celsius/Fahrenheit water temperatures, leaf-to-water ratios, and steep times across green, white, oolong, and black teas for smooth L-theanine.",
  alternates: {
    canonical:
      "https://www.glowlifefocus.com/reviews/loose-leaf-vs-tea-bags-water-temp-caffeine-calculator",
  },
};

const teaSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Loose-Leaf Tea vs Fannings Tea Bags: Water Temperature, Oxidation & L-Theanine Extraction Calculator",
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    author: { "@type": "Organization", name: "GlowLifeFocus Editorial Research" },
    publisher: { "@type": "Organization", name: "GlowLifeFocus" },
    mainEntityOfPage:
      "https://www.glowlifefocus.com/reviews/loose-leaf-vs-tea-bags-water-temp-caffeine-calculator",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Loose-Leaf Tea Water Temperature, Leaf Ratio & L-Theanine Extraction Calculator",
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
        name: "Why does green tea taste bitter when steeped in boiling 100°C (212°F) water?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Savory L-theanine amino acids dissolve readily at 65-80°C (149-176°F), whereas bitter catechins such as epigallocatechin gallate (EGCG) and caffeine extract aggressively above 85-95°C (185-203°F). Boiling 100°C water overwhelms delicate green-tea umami with harsh polyphenol astringency.",
        },
      },
      {
        "@type": "Question",
        name: "Does cold-brewing loose-leaf tea extract L-theanine while lowering caffeine and bitterness?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. At 4°C (39°F) refrigerator temperatures over 6 to 12 hours, water-soluble L-theanine and sweet polysaccharides diffuse steadily while gallated catechins (EGCG), tannins, and caffeine extract at roughly half their hot-water rate, producing zero-astringency infusions.",
        },
      },
      {
        "@type": "Question",
        name: "Do pyramid mesh tea bags release microplastics in hot water?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Translucent pyramid sachets woven from nylon-6 or polyethylene terephthalate (PET) shed microplastics in boiling water. Brewing loose leaves in a 304 stainless steel basket, porcelain gaiwan, unbleached paper filter, or plant-based PLA bio-mesh avoids synthetic polymer shedding.",
        },
      },
      {
        "@type": "Question",
        name: "What water TDS and filtration setup works best for brewing loose-leaf tea?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Moderate-mineral filtered water around 50 to 120 ppm Total Dissolved Solids (TDS) with zero free chlorine preserves delicate floral aromatics far better than chlorinated tap water, hard water above 250 ppm (which forms tea scum), or flat 0-TDS distilled water.",
        },
      },
      {
        "@type": "Question",
        name: "How many times can whole-leaf tea be re-steeped compared to standard tea bags?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Flat paper tea bags filled with crushed CTC fannings flush most tannins and caffeine in one 30-to-60-second steep. Whole rolled Camellia sinensis leaves unfurl progressively over 2 to 3 Western mugs or 3 to 6+ concentrated Gongfu infusions.",
        },
      },
    ],
  },
];

export default function LooseLeafTeaTempCalculatorPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-slate-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teaSchema) }}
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
            Loose-Leaf vs Tea Bags Steep Temp &amp; Caffeine Guide
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="w-3.5 h-3.5" /> Last updated: November 25, 2026
        </span>
      </nav>

      <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-600 leading-relaxed">
        <strong>FTC Affiliate &amp; Informational Disclosure:</strong> GlowLifeFocus earns commissions from qualifying purchases through sponsored merchant links on this page at zero extra cost to you. Extraction figures reflect food-chemistry solubility ranges for <em>Camellia sinensis</em>; caffeine varies by cultivar, bud ratio, harvest season, and steep duration.
      </div>

      {/* Hero Verdict Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 card-accent-water">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 border border-teal-200">
            <Sprout className="w-3.5 h-3.5" /> Tea Chemistry &amp; Kitchen Craft
          </span>
          <span className="text-xs font-extrabold uppercase tracking-wider bg-slate-900 text-teal-300 px-2.5 py-1 rounded-md">
            L-THEANINE &middot; CATECHIN TEMP
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
          Loose-Leaf Tea vs Fannings Tea Bags: Water Temperature, Oxidation &amp; L-Theanine Extraction Calculator
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Most astringent cups of tea fail on two controllable variables: particle geometry and thermal kinetics. Conventional grocery paper bags pack chopped CTC fannings and dust whose high surface-area-to-mass ratio flushes bitter catechins, tannins, and caffeine within 30 to 60 seconds—especially under boiling 100&deg;C (212&deg;F) tap water. Whole rolled <em>Camellia sinensis</em> leaves lock volatile essential oils inside intact cell walls and unfurl progressively across 2 to 3 Western mugs or 3 to 6+ Gongfu infusions when brewed at oxidation-matched temperatures.
        </p>

        <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-1.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-teal-900">
            Quick Selection Verdict
          </p>
          <p className="text-sm text-slate-800 leading-relaxed">
            For <strong>sweet L-theanine umami and minimal bitterness</strong>, brew green tea at <strong>70&ndash;80&deg;C (158&ndash;176&deg;F)</strong>, white buds at <strong>75&ndash;85&deg;C (167&ndash;185&deg;F)</strong>, or cold-brew at <strong>4&deg;C (39&deg;F)</strong>. For <strong>layered floral-roast aroma across 3&ndash;6+ steeps</strong>, select tightly rolled <strong>semi-oxidized oolong at 85&ndash;95&deg;C (185&ndash;203&deg;F)</strong>. Reserve <strong>95&ndash;100&deg;C (203&ndash;212&deg;F)</strong> for <strong>whole-leaf black tea</strong>, paired with chlorine-free filtered water (~<strong>50&ndash;120 ppm TDS</strong>).
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://pboost.me/kcOxdxE"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0d9488", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-95 transition"
          >
            <span>Explore Single-Origin Loose-Leaf Oolong, Green &amp; Black Samplers at iTeaworld</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
          <a
            href="https://pboost.me/PNpz8zD1"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0f172a", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Check Filtered Brewing Water Systems at Waterdrop</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </section>

      <TeaSteepTempCalculator />

      {/* Pros & Trade-Offs Card */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-emerald-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> Whole-Leaf Loose Tea Advantages
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li>
              <strong>Progressive multi-steep unfolding:</strong> Rolled orthodox leaves hydrate layer by layer across 2&ndash;3 Western steeps or 3&ndash;6+ Gongfu gaiwan infusions with evolving top and base aromatics.
            </li>
            <li>
              <strong>Preserved volatile essential oils:</strong> Intact leaf cuticles shield delicate linalool, geraniol, and orchid lactones from oxidizing stale inside porous paper cartons.
            </li>
            <li>
              <strong>Zero synthetic sachet microplastics:</strong> Brewing in a 304 stainless steel basket or porcelain gaiwan eliminates nylon-6 and PET mesh shedding in boiling water.
            </li>
            <li>
              <strong>Lower effective cost per cup:</strong> Spreading a $0.65&ndash;$1.25 dry leaf dose across 3 to 5 infusions beats single-use boutique tea bags discarded after one mug.
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-rose-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-rose-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" /> Trade-Offs &amp; Label Traps to Watch
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li>
              <strong>&ldquo;Silky pyramid&rdquo; polymer trap:</strong> Translucent luxury mesh sachets are commonly woven from petroleum nylon or PET unless labeled unbleached paper or plant-based PLA bio-mesh.
            </li>
            <li>
              <strong>Teaspoon volume mismatch:</strong> One teaspoon of rolled pearl oolong weighs ~4.5 g while fluffy White Peony weighs ~1.2 g; consistent ratios require a 0.1 g pocket scale.
            </li>
            <li>
              <strong>Kettle temperature discipline:</strong> Standard boil-only kettles scorch green tea unless paired with variable temperature presets or vessel cool-down transfers.
            </li>
            <li>
              <strong>Chlorine &amp; hard-water interference:</strong> Tap chlorine dulls floral notes, while &gt;250 ppm hard bicarbonate water precipitates murky surface tea scum.
            </li>
          </ul>
        </div>
      </section>

      {/* Section 1: Particle Physics & Thermal Extraction Kinetics */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-teal-600 shrink-0" /> Particle Physics &amp; Thermal Extraction: Why Tea Bags Turn Astringent
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Green, white, oolong, and black teas all originate from <em>Camellia sinensis</em>. Cup sweetness, caffeine punch, and mouth-drying grip depend on <strong>leaf particle size</strong> after sorting and <strong>enzymatic oxidation</strong> during processing.
        </p>

        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            1. Surface-Area-to-Mass Ratio: CTC Fannings &amp; Dust vs Orthodox Whole Leaf
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Conventional flat paper bags contain <strong>CTC (Crush-Tear-Curl)</strong> granules, <strong>fannings</strong> (0.5&ndash;1.5 mm fragments), and sorting <strong>dust</strong>. Mechanical shredding ruptures plant vacuoles upfront, multiplying exposed surface area per gram. Hot water flushes catechins, tannins, and caffeine out of fannings in 30 to 60 seconds—creating fast dark liquor built for milk and sugar, while losing volatile essential oils during shelf storage and leaving nothing for a second cup. Orthodox whole leaves keep cell walls intact, releasing aromatic compounds gradually as rolled blades unfurl.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            2. Thermal Solubility Thresholds: L-Theanine vs Bitter Catechins (EGCG) &amp; Caffeine
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Every infusion balances savory amino acids against astringent polyphenols. <strong>L-theanine</strong>—the umami, calming amino acid unique to tea—is highly polar and water-soluble at <strong>65&ndash;80&deg;C (149&ndash;176&deg;F)</strong> as well as <strong>4&deg;C (39&deg;F)</strong> cold-brew temperatures. Conversely, bitter gallated catechins led by <strong>epigallocatechin gallate (EGCG)</strong> and alkaloid <strong>caffeine</strong> extract far more aggressively once water exceeds <strong>85&ndash;95&deg;C (185&ndash;203&deg;F)</strong>. Lowering brew water by 15&ndash;25&deg;C on unoxidized green and young white teas preserves sweet L-theanine while curbing catechin scorching.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            3. Vessel Geometry: Western Mug (250 mL) vs Gongfu Gaiwan (100 mL) vs Cold Brew
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            <strong>Western brewing</strong> pairs 2.5&ndash;3.5 g of leaf per 250 mL mug (~1:80 ratio) for 1.5 to 4 minutes across 2 to 3 steeps. <strong>Gongfu brewing</strong> concentrates 4.0&ndash;6.0 g inside a 100 mL porcelain gaiwan (~1:20 ratio) for flash 15-to-35-second pours across 3 to 6+ infusions, capturing peak florals without stewing bitter tannins. <strong>Cold-brewing</strong> (5&ndash;7 g per 500 mL pitcher chilled 6&ndash;12 hours) suppresses EGCG and caffeine solubility while extracting smooth L-theanine sweetness.
          </p>
        </div>
      </section>

      {/* Light-Bar Mid-Article CTA */}
      <a
        href="https://pboost.me/kcOxdxE"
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
              Ready to compare unoxidized green, white bud, rolled oolong &amp; orthodox black harvests side by side?
            </p>
            <p className="text-xs text-teal-800/80">
              Explore Single-Origin Loose-Leaf Oolong, Green &amp; Black Samplers at iTeaworld
            </p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-teal-700 shrink-0 group-hover:translate-x-1 transition-transform" />
      </a>

      {/* Section 2: Oxidation Class Brewing Matrix Table */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Validated Brewing Temperature &amp; Ratio Matrix by Oxidation Class
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          During leaf processing, polyphenol oxidase converts simple catechins into golden <strong>theaflavins</strong> and rich <strong>thearubigins</strong>. Higher oxidation and tight ball-rolling require hotter water to open dense cellular tissue:
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Tea Class &amp; Grade</th>
                <th className="p-3.5">Oxidation Level</th>
                <th className="p-3.5">Validated Water Temp</th>
                <th className="p-3.5">Western (250 mL)</th>
                <th className="p-3.5">Gongfu (100 mL) &amp; Steeps</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Steamed / Pan-Fired Green</td>
                <td className="p-3.5">0% (enzyme-fixed)</td>
                <td className="p-3.5 font-semibold text-teal-800">70&ndash;80&deg;C (158&ndash;176&deg;F)</td>
                <td className="p-3.5">2.5&ndash;3.0 g &middot; 90&ndash;150s</td>
                <td className="p-3.5">3.5&ndash;4.5 g &middot; 20&ndash;35s (3&ndash;4x)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Silver Needle &amp; White Peony</td>
                <td className="p-3.5">5&ndash;10% (air-withered)</td>
                <td className="p-3.5 font-semibold text-teal-800">75&ndash;85&deg;C (167&ndash;185&deg;F)</td>
                <td className="p-3.5">3.0&ndash;3.5 g &middot; 150&ndash;210s</td>
                <td className="p-3.5">4.0&ndash;5.0 g &middot; 25&ndash;45s (4&ndash;5x)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">High-Mountain &amp; Roasted Oolong</td>
                <td className="p-3.5">15&ndash;75% (semi-oxidized)</td>
                <td className="p-3.5 font-semibold text-teal-800">85&ndash;95&deg;C (185&ndash;203&deg;F)</td>
                <td className="p-3.5">3.0&ndash;4.0 g &middot; 120&ndash;180s</td>
                <td className="p-3.5">5.0&ndash;6.0 g &middot; 20&ndash;35s (4&ndash;6x+)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Whole-Leaf Orthodox Black</td>
                <td className="p-3.5">85&ndash;100% (theaflavins)</td>
                <td className="p-3.5 font-semibold text-teal-800">95&ndash;100&deg;C (203&ndash;212&deg;F)</td>
                <td className="p-3.5">2.5&ndash;3.2 g &middot; 150&ndash;240s</td>
                <td className="p-3.5">4.0&ndash;5.0 g &middot; 15&ndash;30s (4&ndash;5x)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Flat Paper Bag (CTC Fannings)</td>
                <td className="p-3.5">Typically 90&ndash;100%</td>
                <td className="p-3.5">90&ndash;98&deg;C (194&ndash;208&deg;F)</td>
                <td className="p-3.5">1.8&ndash;2.2 g &middot; 30&ndash;60s</td>
                <td className="p-3.5">Single steep (tannin flush)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4">
          <strong>Vessel Thermal-Drop Rule (No Variable Kettle Needed):</strong> Each pour of 100&deg;C (212&deg;F) water into an unheated ceramic mug or glass pitcher sheds roughly <strong>8&ndash;10&deg;C (14&ndash;18&deg;F)</strong>. One transfer hits ~90&deg;C (194&deg;F) for semi-oxidized oolong; two transfers land squarely inside <strong>75&ndash;80&deg;C (167&ndash;176&deg;F)</strong> for green and white teas.
        </p>
      </section>

      {/* Section 3: Sachet Polymers, Water Chemistry & Illustrative Cost Math */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <Droplets className="w-5 h-5 text-teal-600 shrink-0" /> Sachet Microplastics, 50&ndash;120 ppm Water Chemistry &amp; Per-Cup Math
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Even accurately weighed single-origin leaves lose aromatic clarity when steeped inside synthetic plastic mesh or poured with heavily chlorinated municipal water. Evaluating infuser material alongside dissolved mineral chemistry protects both flavor purity and long-term cost per cup:
        </p>
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            <strong>Sachet Material Safety:</strong> Silky pyramid sachets molded from <strong>nylon-6</strong> or <strong>PET plastic</strong> shed microplastics and nanoplastics in 95&ndash;100&deg;C water. Brewing loose leaves in a wide <strong>304 stainless steel basket</strong> or <strong>glazed porcelain infuser</strong>—or choosing unbleached paper or certified <strong>PLA bio-mesh</strong> for travel—eliminates synthetic polymer shedding while letting rolled leaves expand 4x to 6x in volume.
          </p>
          <p>
            <strong>Brewing Water Chemistry:</strong> Brewed tea is over 98.5% water. Municipal free chlorine reacts with phenols to form medicinal off-odors, hard tap water (&gt;250 ppm calcium bicarbonate) forms dull surface <strong>tea scum</strong>, and 0-TDS distilled water tastes flat and sharply astringent. Moderate-mineral filtered water (~<strong>50&ndash;120 ppm TDS, zero free chlorine</strong>) delivers clean floral lift and balanced body.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Format Tier (Illustrative Example)</th>
                <th className="p-3.5">Pack Price</th>
                <th className="p-3.5">Steeps / Dose</th>
                <th className="p-3.5">500-Cup Cost</th>
                <th className="p-3.5">Effective Cost / Serving</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Grocery Paper Fannings Bag (2 g)</td>
                <td className="p-3.5">$6.50 / 20 bags</td>
                <td className="p-3.5">1 cup</td>
                <td className="p-3.5">$162.50</td>
                <td className="p-3.5">~$0.33 / cup (high astringency)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Boutique Pyramid Sachet (2.5 g)</td>
                <td className="p-3.5">$13.50 / 20 bags</td>
                <td className="p-3.5">1&ndash;1.5 cups</td>
                <td className="p-3.5">$270.00 &ndash; $337.50</td>
                <td className="p-3.5">~$0.54&ndash;$0.68 / cup</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Whole-Leaf Green / Black (3 g Mug)</td>
                <td className="p-3.5">$22.00 / 100 g</td>
                <td className="p-3.5">3 &times; 250 mL mugs</td>
                <td className="p-3.5">$110.00</td>
                <td className="p-3.5">~$0.22 / mug (stainless basket)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Rolled Oolong Whole Leaf (3.5 g / 5 g)</td>
                <td className="p-3.5">$25.00 / 100 g</td>
                <td className="p-3.5">4x Mug / 5x Gaiwan</td>
                <td className="p-3.5">$109.38 &ndash; $125.00</td>
                <td className="p-3.5">~$0.22&ndash;$0.25 / steep</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-base font-extrabold text-slate-900">
            5-Step Loose-Leaf &amp; Brewing Water Verification Checklist
          </h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              <strong>Inspect wet spent leaves:</strong> Unfurled whole-leaf tea displays intact buds and serrated leaf margins rather than uniform brown confetti.
            </li>
            <li>
              <strong>Check harvest window &amp; origin details:</strong> Favor pouches listing harvest season, cultivar, and growing region over generic blended cartons.
            </li>
            <li>
              <strong>Use wide non-plastic infusers:</strong> Pick a &ge;6 cm 304 stainless basket or porcelain gaiwan so rolled oolong leaves expand without compression, avoiding nylon/PET mesh.
            </li>
            <li>
              <strong>Filter chlorine &amp; excess hardness:</strong> Use activated carbon filtration for chlorine removal or remineralized RO if local tap water exceeds 250 ppm TDS.
            </li>
            <li>
              <strong>Decant dry between infusions:</strong> Lift the basket or pour the gaiwan completely empty after each steep so trapped hot water does not over-extract bitter tannins.
            </li>
          </ol>
        </div>
      </section>

      {/* Dark Promo Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950 text-white rounded-2xl p-6 sm:p-8 space-y-4 shadow-md">
        <p className="text-xs font-extrabold uppercase tracking-wider text-teal-300">
          Whole-Leaf Craft &amp; Clean Brewing Water
        </p>
        <h2 className="text-xl sm:text-2xl font-black">
          Pair Single-Origin Whole-Leaf Samplers with Chlorine-Free Brewing Water
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
          Compare single-origin oolong, green, white, and orthodox black tasting samplers alongside countertop and under-sink carbon or remineralized water filtration systems:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://pboost.me/kcOxdxE"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#14b8a6", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold hover:opacity-95 transition"
          >
            <span>Explore Single-Origin Loose-Leaf Oolong, Green &amp; Black Samplers at iTeaworld</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
          <a
            href="https://pboost.me/PNpz8zD1"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#334155", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Check Filtered Brewing Water Systems at Waterdrop</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </section>

      {/* Collapsible FAQ */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" /> Frequently Asked Questions
        </h2>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Why does green tea taste bitter when steeped in boiling 100&deg;C (212&deg;F) water?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Savory L-theanine amino acids dissolve readily at 65-80&deg;C (149-176&deg;F), whereas bitter catechins such as epigallocatechin gallate (EGCG) and caffeine extract aggressively above 85-95&deg;C (185-203&deg;F). Boiling 100&deg;C water overwhelms delicate green-tea umami with harsh polyphenol astringency.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Does cold-brewing loose-leaf tea extract L-theanine while lowering caffeine and bitterness?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Yes. At 4&deg;C (39&deg;F) refrigerator temperatures over 6 to 12 hours, water-soluble L-theanine and sweet polysaccharides diffuse steadily while gallated catechins (EGCG), tannins, and caffeine extract at roughly half their hot-water rate, producing zero-astringency infusions.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Do pyramid mesh tea bags release microplastics in hot water?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Translucent pyramid sachets woven from nylon-6 or polyethylene terephthalate (PET) shed microplastics in boiling water. Brewing loose leaves in a 304 stainless steel basket, porcelain gaiwan, unbleached paper filter, or plant-based PLA bio-mesh avoids synthetic polymer shedding.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>What water TDS and filtration setup works best for brewing loose-leaf tea?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Moderate-mineral filtered water around 50 to 120 ppm Total Dissolved Solids (TDS) with zero free chlorine preserves delicate floral aromatics far better than chlorinated tap water, hard water above 250 ppm (which forms tea scum), or flat 0-TDS distilled water.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>How many times can whole-leaf tea be re-steeped compared to standard tea bags?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Flat paper tea bags filled with crushed CTC fannings flush most tannins and caffeine in one 30-to-60-second steep. Whole rolled Camellia sinensis leaves unfurl progressively over 2 to 3 Western mugs or 3 to 6+ concentrated Gongfu infusions.
          </p>
        </details>
      </section>

      {/* Related Guides */}
      <section className="space-y-4">
        <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-teal-600 shrink-0" /> Related Everyday Buying Guides
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/reviews/water-filter-pitcher-vs-under-sink-ro"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Brewing Water</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Water Filter Pitcher vs Under-Sink Carbon vs Reverse Osmosis &rarr;
            </p>
          </Link>
          <Link
            href="/reviews/indoor-hydroponic-garden-ppfd-electricity-calculator"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Kitchen Botanicals</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Countertop Hydroponic Herb Gardens: PPFD &amp; Electricity Guide &rarr;
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
