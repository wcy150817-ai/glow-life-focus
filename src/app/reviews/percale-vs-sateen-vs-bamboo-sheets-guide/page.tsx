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
} from "lucide-react";
import { SheetWeaveSelector } from "./SheetWeaveSelector";

export const metadata: Metadata = {
  title: "Percale vs Sateen vs Bamboo Sheets: Thread Count & GSM",
  description:
    "Compare percale, sateen, and bamboo sheets by weave geometry, 200–400 thread count sweet spots, GSM weight, and cooling airflow for hot sleepers.",
  alternates: {
    canonical: "https://www.glowlifefocus.com/reviews/percale-vs-sateen-vs-bamboo-sheets-guide",
  },
};

const sheetsSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Percale vs Sateen vs Bamboo Sheets: Why Weave & GSM Beat 1,000-Thread-Count Marketing",
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    author: { "@type": "Organization", name: "GlowLifeFocus Editorial Research" },
    publisher: { "@type": "Organization", name: "GlowLifeFocus" },
    mainEntityOfPage: "https://www.glowlifefocus.com/reviews/percale-vs-sateen-vs-bamboo-sheets-guide",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Sheet Weave & Thread Count Cooling Selector",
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
        name: "Why are 800 to 1,200 thread count sheets often hotter and less durable than 300 thread count?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A physical square inch of single-ply cotton yarn comfortably fits roughly 200 to 400 threads. Packages advertising 800 to 1,200 thread count commonly twist two or three weak short-staple fibers together (multi-ply) and count every strand separately, choking off airflow and increasing pilling.",
        },
      },
      {
        "@type": "Question",
        name: "Which sleeps cooler between cotton percale and cotton sateen?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Cotton percale sleeps noticeably cooler because its 1-over-1-under grid weave leaves microscopic breathing gaps and stands crisply off the body, whereas sateen's 3-or-4-over-1-under float weave packs yarns closer and drapes against the skin.",
        },
      },
      {
        "@type": "Question",
        name: "What GSM (grams per square meter) range works best for breathable summer bedding?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Lightweight cooling percale typically falls between 85 and 125 GSM, balanced year-round cotton and bamboo weaves sit around 120 to 150 GSM, and warmer winter sateen or flannel exceeds 150 to 170+ GSM.",
        },
      },
      {
        "@type": "Question",
        name: "What does OEKO-TEX Standard 100 mean on bed sheet labels?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "OEKO-TEX Standard 100 certifies that finished textile components—including yarns, dyes, and elastic—have been lab-tested against a regulated list of harmful substances such as formaldehyde, azo dyes, and heavy metals.",
        },
      },
    ],
  },
];

export default function SheetsGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-slate-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sheetsSchema) }}
      />

      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Link href="/" className="hover:text-teal-700 font-medium">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Percale vs Sateen vs Bamboo Sheets Guide</span>
        </div>
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="w-3.5 h-3.5" /> Last updated: November 25, 2026
        </span>
      </nav>

      <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-600 leading-relaxed">
        <strong>FTC Affiliate &amp; Informational Disclosure:</strong> GlowLifeFocus earns commissions from qualifying purchases through sponsored merchant links on this page at zero additional cost to you. Textile specifications below reflect standard weave geometry, thread count math, and GSM fabric density benchmarks.
      </div>

      {/* Hero Verdict Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 card-accent-bedding">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 border border-sky-200">
            <Layers className="w-3.5 h-3.5" /> Bedding &amp; Textile Engineering
          </span>
          <span className="text-xs font-extrabold uppercase tracking-wider bg-slate-900 text-teal-300 px-2.5 py-1 rounded-md">
            200–400 TC &amp; GSM Spec Guide
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
          Percale vs Sateen vs Bamboo Sheets: Why Weave Geometry &amp; GSM Beat 1,000-Thread-Count Labels
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          For decades, department-store packaging trained shoppers to equate higher thread count with higher luxury—pushing &ldquo;1,000-thread-count&rdquo; sets that trap body heat like a plastic tarp and pill after six washes. In textile engineering, breathability and hand-feel depend far more on <strong>weave architecture (1-over-1 percale vs 4-over-1 sateen)</strong>, <strong>cotton staple length</strong>, and <strong>fabric weight in grams per square meter (GSM)</strong> than inflated multi-ply yarn counts.
        </p>

        <div className="bg-sky-50/70 border border-sky-200 rounded-xl p-4 space-y-1.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-sky-950">Quick Buyer Verdict</p>
          <p className="text-sm text-slate-800 leading-relaxed">
            Pick <strong>250–350 TC single-ply cotton percale</strong> for crisp hotel airflow if you sleep hot; pick <strong>bamboo viscose/lyocell</strong> if you sleep warm yet dislike crisp cotton rustle; and pick <strong>300–450 TC cotton sateen</strong> if you want a heavier, wrinkle-resistant, silky drape for cooler seasons.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://app.partnermatic.com/track/547e_a4fesfVpw3_aUutzyu27BtHCr1kr4Dwpmye6IVaDT2rKbfaX5o"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0d9488", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-95 transition"
          >
            <span>Shop Percale &amp; Bamboo Sheet Sets at Linens &amp; Hutch</span>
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
            <span>Compare Deep-Pocket Sheet Collections at Mellanni</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <SheetWeaveSelector />

      {/* Pros & Cons Card */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-emerald-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Percale &amp; Single-Ply Cotton Strengths
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li><strong>Maximum grid airflow:</strong> Every warp thread crosses over and under every weft thread (1:1 plain weave), creating thousands of open micro-vents per square foot.</li>
            <li><strong>Higher snag &amp; pet-claw resistance:</strong> Without long exposed surface &ldquo;float&rdquo; yarns, percale resists pet claws, rough heels, and washer agitator snags better than delicate sateen.</li>
            <li><strong>Gets softer without losing crispness:</strong> Long-staple single-ply cotton relaxes progressively across 10–20 wash cycles without fuzzing into lint balls.</li>
            <li><strong>Cool dry touch on contact:</strong> Stands lightly away from damp skin rather than clinging during humid summer nights.</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-rose-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-rose-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" /> Sateen, Bamboo &amp; Microfiber Trade-Offs
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li><strong>Percale wrinkles visibly out of the dryer:</strong> Crisp 100% cotton percale creases naturally unless removed promptly on low heat—a cosmetic trait smooth sateen avoids.</li>
            <li><strong>Sateen sleeps warmer &amp; snags easier:</strong> Exposing three or four yarns over each cross-thread boosts sheen and drape but reduces convective heat escape.</li>
            <li><strong>Bamboo requires gentle cold-water care:</strong> Regenerated cellulose fibers (bamboo viscose/rayon) weaken slightly when wet and shrink or pill under high-heat commercial dryers or chlorine bleach.</li>
            <li><strong>Brushed polyester microfiber traps humidity:</strong> Budget brushed microfiber offers ultra-low cost and zero wrinkles, yet synthetic hydrophobic fibers do not absorb moisture vapor like natural cellulose.</li>
          </ul>
        </div>
      </section>

      {/* Section 1: Thread Count Inflation & Staple Length */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          How the &ldquo;1,000 Thread Count&rdquo; Multi-Ply Trick Works—and What to Check Instead
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Thread count (TC) simply sums the vertical warp threads plus horizontal weft threads woven inside one square inch of fabric—for example, 150 vertical threads + 150 horizontal threads equals <strong>300 thread count</strong>. Using clean, strong <strong>single-ply long-staple cotton</strong> (fibers measuring roughly 1.25 to 1.5+ inches long), a physical loom fits about 200 to 400 yarns into a breathable square inch.
        </p>

        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            1. Single-Ply Long-Staple vs 3-Ply Short-Staple Inflation
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            To print &ldquo;900 TC&rdquo; or &ldquo;1,200 TC&rdquo; on a budget package, mills spin short leftover cotton fibers (&lt;1 inch) that are too weak to survive loom tension alone, twist three strands into a single rope-like 3-ply yarn, weave a 300-yarn grid, and multiply 300 &times; 3 = 900. Those short fiber ends poke out of the twist after a few washes, creating rough surface pilling while the thick multi-ply yarns block air circulation.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            2. GSM (Grams per Square Meter) as the True Weight Yardstick
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            When brands disclose GSM—or when comparing fabric specs—<strong>85 to 120 GSM</strong> indicates airy summer-weight percale (typically 200–250 TC), <strong>120 to 150 GSM</strong> represents balanced year-round percale, bamboo twill, or mid-weight sateen (280–400 TC), and <strong>155+ GSM</strong> signals dense cold-weather sateen or brushed cotton flannel.
          </p>
        </div>
      </section>

      {/* Light-Bar CTA */}
      <a
        href="https://bbux.me/R9xC60ctk"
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
              Comparing oversized duvet covers, quilts &amp; extra-deep fitted sheet pockets?
            </p>
            <p className="text-xs text-teal-800/80">
              Check OEKO-TEX certified cotton, linen-blend, and quilt dimensions at Southshore Fine Linens
            </p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-teal-700 shrink-0 group-hover:translate-x-1 transition-transform" />
      </a>

      {/* Section 2: Weave Comparison Table */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Side-by-Side Textile Comparison: Percale vs Sateen vs Bamboo vs Microfiber
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Attribute</th>
                <th className="p-3.5">Cotton Percale</th>
                <th className="p-3.5">Cotton Sateen</th>
                <th className="p-3.5">Bamboo Viscose / Lyocell</th>
                <th className="p-3.5">Brushed Microfiber</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Weave Pattern</td>
                <td className="p-3.5">1-over, 1-under grid</td>
                <td className="p-3.5">3/4-over, 1-under float</td>
                <td className="p-3.5">Twill or sateen weave</td>
                <td className="p-3.5">Tight synthetic plain weave</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Sweet-Spot TC</td>
                <td className="p-3.5">200 – 350 TC (single-ply)</td>
                <td className="p-3.5">300 – 500 TC (single-ply)</td>
                <td className="p-3.5">250 – 350 TC</td>
                <td className="p-3.5">Measured by GSM (90–120 GSM)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Surface Feel</td>
                <td className="p-3.5">Crisp, cool, matte</td>
                <td className="p-3.5">Silky, smooth, subtle sheen</td>
                <td className="p-3.5">Fluid, cool-slick, heavy drape</td>
                <td className="p-3.5">Peach-skin brushed softness</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Airflow &amp; Moisture</td>
                <td className="p-3.5">Highest convective airflow</td>
                <td className="p-3.5">Moderate (warmer drape)</td>
                <td className="p-3.5">High moisture absorption</td>
                <td className="p-3.5">Low vapor absorption</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Wrinkle Resistance</td>
                <td className="p-3.5">Low (creases naturally)</td>
                <td className="p-3.5">Moderate to High</td>
                <td className="p-3.5">Moderate (drapes out)</td>
                <td className="p-3.5">Highest (near wrinkle-free)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-base font-extrabold text-slate-900">4 Pocket-Depth &amp; Care Checks Before Ordering</h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li><strong>Measure total mattress height + topper thickness:</strong> Standard 12&Prime; fitted pockets pop off modern 14&Prime; hybrid mattresses plus 2&Prime; toppers; look for <strong>15&Prime; to 16&Prime;+ deep pockets</strong> with 360-degree perimeter elastic and corner straps.</li>
            <li><strong>Skip liquid fabric softener on breathable weaves:</strong> Waxy quaternary ammonium softeners and dryer sheets coat cotton and bamboo fibers, clogging moisture-wicking pores within a few washes.</li>
            <li><strong>Check envelope vs zippered pillowcase closures:</strong> Side sleepers sensitive to hardware ridges often prefer 6-inch inner envelope folds over metal or plastic zippers.</li>
            <li><strong>Wash dark dyes in cold water separately first:</strong> Cold gentle cycles with mild enzyme-free detergent preserve long-staple tensile strength and prevent shrinkage on fitted corners.</li>
          </ol>
        </div>
      </section>

      {/* Section 3: Fiber Origin & Closed-Loop Solvent Breakdown */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Cotton Staple Origin &amp; Bamboo Processing: Supima vs Egyptian vs Lyocell
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Two percale sheet sets with identical 300-thread-count weaves can perform completely differently over five years depending on raw fiber staple length and how regenerated bamboo cellulose is processed at the mill:
        </p>
        <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 mb-1">
              1. Extra-Long-Staple (ELS) Supima vs Generic &ldquo;Egyptian Cotton&rdquo; Labels
            </h3>
            <p>
              Standard upland cotton produces fibers around 0.8 to 1.1 inches long, whereas Extra-Long-Staple (ELS) <em>Gossypium barbadense</em> fibers exceed 1.375 inches. Longer individual fibers require fewer exposed splice points per yard of spun yarn, directly reducing surface fuzzing and seam tearing. Note that generic &ldquo;100% Egyptian Cotton&rdquo; labels on low-cost retail packages sometimes use shorter upland varieties grown in Egypt rather than certified ELS Giza cotton—whereas trademarked <strong>Supima</strong> strictly verifies American-grown ELS Pima cotton fibers.
            </p>
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 mb-1">
              2. Bamboo Viscose/Rayon vs Closed-Loop Bamboo Lyocell (Tencel-Style)
            </h3>
            <p>
              Virtually all silky &ldquo;100% bamboo&rdquo; bed sheets are regenerated cellulose textiles rather than mechanically combed bast linen. Conventional <strong>bamboo viscose (rayon)</strong> dissolves pulp using sodium hydroxide and carbon disulfide, producing ultra-drapey fabric at accessible retail prices. <strong>Bamboo or eucalyptus lyocell</strong> uses a non-toxic amine-oxide solvent in a closed-loop recovery system that recycles over 99% of water and solvent while preserving slightly higher wet fiber tenacity in home washing machines.
            </p>
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 mb-1">
              3. Illustrative 5-Year Sheet Rotation Math
            </h3>
            <p>
              Rotating two breathable sheet sets weekly cuts elastic and friction wear in half compared to washing and tumble-drying the exact same fitted sheet 52 times per year. Illustrative example: three $29 microfiber sets replaced every 14–18 months due to pilling or trapped body oils cost roughly $87–$116 over five years, whereas two $75–$95 long-staple percale or bamboo sets rotated bi-weekly commonly last four to six years while maintaining cooler nighttime airflow.
            </p>
          </div>
        </div>
      </section>

      {/* Dark Promo Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-sky-950 to-slate-950 text-white rounded-2xl p-6 sm:p-8 space-y-4 shadow-md">
        <p className="text-xs font-extrabold uppercase tracking-wider text-teal-300">Verified Bedding Storefronts</p>
        <h2 className="text-xl sm:text-2xl font-black">
          Compare Percale, Bamboo &amp; Deep-Pocket Sheet Sets Direct from Official Stores
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
          Check current seasonal bundle promotions, pocket-depth measurements, and OEKO-TEX textile disclosures before checkout:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://app.partnermatic.com/track/547e_a4fesfVpw3_aUutzyu27BtHCr1kr4Dwpmye6IVaDT2rKbfaX5o"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#14b8a6", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold hover:opacity-95 transition"
          >
            <span>Shop Percale &amp; Bamboo Sheets at Linens &amp; Hutch</span>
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
            <span>Explore Deep-Pocket Sets at Mellanni Fine Linens</span>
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
            <span>Why are 800 to 1,200 thread count sheets often hotter and less durable than 300 thread count?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            A physical square inch of single-ply cotton yarn comfortably fits roughly 200 to 400 threads. Packages advertising 800 to 1,200 thread count commonly twist two or three weak short-staple fibers together (multi-ply) and count every strand separately, choking off airflow and increasing pilling.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Which sleeps cooler between cotton percale and cotton sateen?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Cotton percale sleeps noticeably cooler because its 1-over-1-under grid weave leaves microscopic breathing gaps and stands crisply off the body, whereas sateen&apos;s 3-or-4-over-1-under float weave packs yarns closer and drapes against the skin.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>What GSM (grams per square meter) range works best for breathable summer bedding?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Lightweight cooling percale typically falls between 85 and 125 GSM, balanced year-round cotton and bamboo weaves sit around 120 to 150 GSM, and warmer winter sateen or flannel exceeds 150 to 170+ GSM.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>What does OEKO-TEX Standard 100 mean on bed sheet labels?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            OEKO-TEX Standard 100 certifies that finished textile components—including yarns, dyes, and elastic—have been lab-tested against a regulated list of harmful substances such as formaldehyde, azo dyes, and heavy metals.
          </p>
        </details>
      </section>

      {/* Related Guides */}
      <section className="space-y-4">
        <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-teal-600" /> Related Sleep &amp; Everyday Guides
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/reviews/hybrid-vs-memory-foam-mattress-guide"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Sleep &amp; Mattresses</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Hybrid vs All-Foam Mattresses: Coil Gauge &amp; PCF Density Guide &rarr;
            </p>
          </Link>
          <Link
            href="/reviews/polarized-vs-non-polarized-sunglasses-guide"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Eyewear &amp; Style</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Polarized vs Non-Polarized Sunglasses: VLT% &amp; Lens Material Guide &rarr;
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
