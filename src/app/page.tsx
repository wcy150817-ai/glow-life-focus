import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  BedDouble,
  BookOpen,
  Calculator,
  ChevronDown,
  Droplets,
  ExternalLink,
  FlaskConical,
  KeyRound,
  Layers,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Consumer Buying Guides & 5-Year TCO Calculators (2026)",
  description:
    "Compare skincare active pH compatibility, mattress coil & foam specs, NSF water filter 5-year costs, polarized lenses, and family vaults. Try our free tools.",
  alternates: {
    canonical: "https://www.glowlifefocus.com",
  },
};

const FEATURED_GUIDES = [
  {
    id: "skincare-beauty",
    accentClass: "card-accent-beauty",
    badge: "Beauty & Formulation",
    badgeBg: "bg-rose-50 text-rose-700 border-rose-200",
    ribbon: "INTERACTIVE pH TOOL",
    icon: FlaskConical,
    iconColor: "text-rose-600",
    title: "Daily Skincare Active Layering & pH Compatibility Checker",
    summary:
      "Check AM/PM scheduling across L-ascorbic acid (pH < 3.5 Duke parameters), glycolic/salicylic acids, niacinamide, copper peptides, and retinoids before stacking serums.",
    specs: ["Duke pH < 3.5 Vitamin C threshold", "6-active conflict & oxidation matrix", "Airless vs dropper packaging audit"],
    reviewHref: "/reviews/daily-skincare-ingredient-checker",
    merchantHref: "https://app.partnermatic.com/track/175di_aUTf1T2oQj4nuqB0Xzc8WC06mTuiTENrNC_aad32L6Y7EZvSY",
    merchantLabel: "Shop Olive Young Global",
  },
  {
    id: "sleep-wellness",
    accentClass: "card-accent-sleep",
    badge: "Sleep & Ergonomics",
    badgeBg: "bg-indigo-50 text-indigo-700 border-indigo-200",
    ribbon: "COIL & PCF SELECTOR",
    icon: BedDouble,
    iconColor: "text-indigo-600",
    title: "Hybrid vs All-Foam Mattresses: Coil Gauge, PCF & Sleeper Fit",
    summary:
      "Match your body weight and primary sleep posture to exact steel coil gauges (12–15.5 ga) and memory foam densities (3.0–5.0+ PCF) so comfort layers resist premature sagging.",
    specs: ["12–15.5 steel wire gauge breakdown", "Memory foam PCF longevity tiers", "Side, back & stomach firmness map"],
    reviewHref: "/reviews/hybrid-vs-memory-foam-mattress-guide",
    merchantHref: "https://app.partnermatic.com/track/1ebfKNisx834DbuEY3PNCtESuFnu_bR_a60Dih_aMWd5YklvuCPyAX2kMl3V_ahsK6eLXZOo6nqbrA1AIl2tY_aHDrteU94jpO68narT7YW_appw_c_c?url=https%3A%2F%2Fwww.casper.com",
    merchantLabel: "Compare Casper Mattresses",
  },
  {
    id: "bedding-weaves",
    accentClass: "card-accent-bedding",
    badge: "Bedding & Textiles",
    badgeBg: "bg-sky-50 text-sky-700 border-sky-200",
    ribbon: "HOT-SLEEPER WEAVE GUIDE",
    icon: Layers,
    iconColor: "text-sky-600",
    title: "Percale vs Sateen vs Bamboo Sheets: Thread Count & GSM Guide",
    summary:
      "Why 250–350 single-ply percale sleeps cooler than 800-thread-count multi-ply sateen, plus an interactive bedroom temperature & weave selector.",
    specs: ["1-over-1 percale vs 4-over-1 sateen", "85–150+ GSM weight & airflow guide", "Multi-ply thread count inflation trap"],
    reviewHref: "/reviews/percale-vs-sateen-vs-bamboo-sheets-guide",
    merchantHref: "https://app.partnermatic.com/track/547e_a4fesfVpw3_aUutzyu27BtHCr1kr4Dwpmye6IVaDT2rKbfaX5o",
    merchantLabel: "Explore Linens & Hutch",
  },
  {
    id: "home-living",
    accentClass: "card-accent-water",
    badge: "Home & Water Filtration",
    badgeBg: "bg-teal-50 text-teal-700 border-teal-200",
    ribbon: "5-YEAR TCO CALCULATOR",
    icon: Droplets,
    iconColor: "text-teal-600",
    title: "Water Filter Pitcher vs Under-Sink Carbon vs Reverse Osmosis",
    summary:
      "Model 5-year replacement cartridge costs by daily household gallons and decode NSF/ANSI 42, 53, 58, and 401 contaminant reduction claims.",
    specs: ["NSF/ANSI 42, 53, 58 & 401 decoded", "Per-gallon 5-year refill cost math", "Lead, PFAS & TDS media comparison"],
    reviewHref: "/reviews/water-filter-pitcher-vs-under-sink-ro",
    merchantHref: "https://bbux.me/c9xzDEzw",
    merchantLabel: "View Aquasana Systems",
  },
  {
    id: "style-eyewear",
    accentClass: "card-accent-eyewear",
    badge: "Eyewear & Outdoor Gear",
    badgeBg: "bg-amber-50 text-amber-800 border-amber-200",
    ribbon: "VLT% & LENS SELECTOR",
    icon: Sun,
    iconColor: "text-amber-600",
    title: "Polarized vs Non-Polarized Sunglasses: VLT%, Tint & Warranty Guide",
    summary:
      "When glare-cutting polarization helps on water and highways—and when pilots, skiers, and LCD instrument readers need non-polarized crystal or nylon optics.",
    specs: ["8%–25% VLT tint conditions table", "Crystal glass vs polycarbonate vs nylon", "Ray-Ban & Revo 24-month warranty specs"],
    reviewHref: "/reviews/polarized-vs-non-polarized-sunglasses-guide",
    merchantHref: "https://bbux.me/c9xCK5Aw",
    merchantLabel: "Explore Revo Polarized Optics",
  },
  {
    id: "digital-essentials",
    accentClass: "card-accent-security",
    badge: "Household Digital Safety",
    badgeBg: "bg-violet-50 text-violet-700 border-violet-200",
    ribbon: "5-SEAT FAMILY VAULTS",
    icon: KeyRound,
    iconColor: "text-violet-600",
    title: "Family Password Manager Comparison: Shared Vaults & Passkeys",
    summary:
      "Compare zero-knowledge encryption models (AES-256-GCM Secret Key vs XChaCha20), emergency family recovery kits, and 5-year household seat pricing.",
    specs: ["Zero-knowledge Secret Key vs Argon2id", "Guest Wi-Fi & tax vault sharing", "Emergency lockout recovery workflows"],
    reviewHref: "/reviews/family-password-manager-comparison",
    merchantHref: "https://bbux.me/P9xAzh5at",
    merchantLabel: "Compare 1Password Plans",
  },
];

const homeJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "GlowLifeFocus",
    url: "https://www.glowlifefocus.com",
    description:
      "Specification-driven consumer buying guides, active compatibility tools, and 5-year ownership cost calculators.",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How does GlowLifeFocus evaluate consumer products without paid ratings?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Every buying guide on GlowLifeFocus evaluates verifiable engineering and formulation specifications—such as NSF/ANSI contaminant standards, mattress foam PCF density, textile weave GSM, and multi-year refill costs—rather than invented star scores or paid placements.",
        },
      },
      {
        "@type": "Question",
        name: "Do affiliate links change the price I pay at checkout?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Clicking a sponsored merchant link on GlowLifeFocus never increases your retail checkout price. Qualifying purchases may earn GlowLifeFocus a referral commission from the merchant or affiliate network.",
        },
      },
    ],
  },
];

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />

      {/* Animated Mesh Hero + Stats Bar */}
      <section className="hero-mesh rounded-3xl text-white overflow-hidden shadow-xl border border-teal-900/60">
        <div className="hero-dots p-7 sm:p-12 lg:p-14 space-y-8">
          <div className="inline-flex items-center gap-2 bg-teal-400/15 border border-teal-300/30 text-teal-200 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            Specification-First Consumer Research &amp; Interactive Calculators
          </div>

          <div className="space-y-4 max-w-3xl">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.12]">
              Stop Buying Marketing Hype. Compare Real Specs &amp; 5-Year Ownership Math.
            </h1>
            <p className="text-slate-200/90 text-base sm:text-lg leading-relaxed">
              From skincare active pH thresholds and NSF water filter refill costs to mattress foam density and polarized lens optics—GlowLifeFocus builds free interactive tools that help you verify what matters before checkout.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/reviews/daily-skincare-ingredient-checker"
              className="cta-glow inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold px-6 py-3.5 rounded-xl text-sm transition"
            >
              <Calculator className="w-4 h-4" />
              Open Skincare pH Compatibility Tool &rarr;
            </Link>
            <Link
              href="/reviews/water-filter-pitcher-vs-under-sink-ro"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition"
            >
              Compare 5-Year Water Filter TCO
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-white/15">
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <p className="text-2xl font-black text-teal-300">6</p>
              <p className="text-xs text-slate-300 mt-0.5">Core Everyday Verticals</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <p className="text-2xl font-black text-teal-300">15+</p>
              <p className="text-xs text-slate-300 mt-0.5">NSF, pH &amp; Material Specs</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <p className="text-2xl font-black text-teal-300">5-Yr</p>
              <p className="text-xs text-slate-300 mt-0.5">Refill &amp; Renewal TCO Math</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <p className="text-2xl font-black text-teal-300">0</p>
              <p className="text-xs text-slate-300 mt-0.5">Invented Star Scores</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dual-CTA Buying Guide & Partner Cards */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
              2026 Flagship Guides &amp; Interactive Calculators
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Research by Category or Jump Straight to Verified Stores
            </h2>
          </div>
          <Link href="/editorial-policy" className="text-xs font-bold text-teal-700 hover:underline">
            How we verify specs &amp; disclosures &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURED_GUIDES.map((g) => {
            const Icon = g.icon;
            return (
              <article
                key={g.id}
                id={g.id}
                className={`${g.accentClass} bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-6`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg border ${g.badgeBg}`}>
                      <Icon className={`w-3.5 h-3.5 ${g.iconColor}`} />
                      {g.badge}
                    </span>
                    <span className="text-[11px] font-extrabold tracking-wider uppercase bg-slate-900 text-teal-300 px-2.5 py-1 rounded-md">
                      {g.ribbon}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
                    <Link href={g.reviewHref} className="hover:text-teal-700 transition-colors">
                      {g.title}
                    </Link>
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">{g.summary}</p>

                  <ul className="space-y-1.5 pt-1">
                    {g.specs.map((sp) => (
                      <li key={sp} className="text-xs font-medium text-slate-700 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-600 shrink-0" />
                        {sp}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <a
                    href={g.merchantHref}
                    target="_blank"
                    rel="sponsored noopener nofollow"
                    referrerPolicy="unsafe-url"
                    data-qa="color: #ffffff !important"
                    style={{ background: "#0d9488", color: "#ffffff" }}
                    className="cta-glow inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold hover:opacity-95 transition flex-1 min-w-[170px]"
                  >
                    <span>{g.merchantLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  <Link
                    href={g.reviewHref}
                    className="inline-flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition flex-1 min-w-[165px]"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                    <span>Read In-Depth Guide</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Editorial Methodology Grid */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-9 shadow-xs space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-extrabold uppercase tracking-wider text-teal-700">Editorial Standards</p>
          <h2 className="text-2xl font-black text-slate-900">Why Shoppers Use GlowLifeFocus Before Checkout</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2">
            <Award className="w-6 h-6 text-teal-600" />
            <h3 className="font-bold text-slate-900 text-sm">Published Spec Verification</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We anchor comparisons in NSF/ANSI registries, Pinnell pH parameters, coil wire gauges, and optical VLT percentages.
            </p>
          </div>
          <div className="space-y-2">
            <Calculator className="w-6 h-6 text-teal-600" />
            <h3 className="font-bold text-slate-900 text-sm">Interactive Cost Calculators</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Plug in your household size, body weight, or active serums to compute personalized fit and 5-year refill costs.
            </p>
          </div>
          <div className="space-y-2">
            <ShieldCheck className="w-6 h-6 text-teal-600" />
            <h3 className="font-bold text-slate-900 text-sm">No Fake Testing Claims</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We never invent star scores, review counts, or fabricated lab diaries. Unverified figures are clearly labeled as illustrative.
            </p>
          </div>
          <div className="space-y-2">
            <BookOpen className="w-6 h-6 text-teal-600" />
            <h3 className="font-bold text-slate-900 text-sm">Strict FTC Transparency</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every partner link carries clear sponsorship disclosure while preserving transparent merchant attribution.
            </p>
          </div>
        </div>
      </section>

      {/* Homepage Collapsible FAQ */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-9 shadow-xs space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">Frequently Asked Questions</h2>
        <details className="group border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>How does GlowLifeFocus evaluate consumer products without paid ratings?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Every buying guide on GlowLifeFocus evaluates verifiable engineering and formulation specifications—such as NSF/ANSI contaminant standards, mattress foam PCF density, textile weave GSM, and multi-year refill costs—rather than invented star scores or paid placements.
          </p>
        </details>
        <details className="group border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Do affiliate links change the price I pay at checkout?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            No. Clicking a sponsored merchant link on GlowLifeFocus never increases your retail checkout price. Qualifying purchases may earn GlowLifeFocus a referral commission from the merchant or affiliate network.
          </p>
        </details>
      </section>
    </div>
  );
}
