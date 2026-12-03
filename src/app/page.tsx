import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Calculator,
  ChevronDown,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HomeDirectoryClient } from "@/components/HomeDirectoryClient";

export const metadata: Metadata = {
  title: "Consumer Buying Guides & 5-Year TCO Calculators (2026)",
  description:
    "Explore 23 interactive consumer buying guides & calculators across sleep cycles by age, skincare pH, HEPA CADR, NSF water filters, UPF 50+, GaN 100Wh, and more.",
  alternates: {
    canonical: "https://www.glowlifefocus.com",
  },
};

const homeJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "GlowLifeFocus",
    url: "https://www.glowlifefocus.com",
    description:
      "Specification-driven consumer buying guides, active compatibility tools, and 5-year ownership cost calculators across 22 everyday categories.",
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
          text: "Every buying guide on GlowLifeFocus evaluates verifiable engineering and formulation specifications—such as NSF/ANSI contaminant standards, AHAM AC-1 CADR, ASTM F3340 R-values, mattress foam PCF density, textile weave GSM, and multi-year refill costs—rather than invented star scores or paid placements.",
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

      <section className="hero-mesh rounded-3xl text-white overflow-hidden shadow-xl border border-teal-900/60">
        <div className="hero-dots p-7 sm:p-12 lg:p-14 space-y-8">
          <div className="inline-flex items-center gap-2 bg-teal-400/15 border border-teal-300/30 text-teal-200 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            Specification-First Consumer Research &amp; 23 Interactive Calculators
          </div>

          <div className="space-y-4 max-w-3xl">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.12]">
              Stop Buying Marketing Hype. Compare Real Specs &amp; 5-Year Ownership Math.
            </h1>
            <p className="text-slate-200/90 text-base sm:text-lg leading-relaxed">
              From skincare active pH thresholds, HEPA room-size CADR, and NSF water filter refills to mattress coil gauges, ASTM sleeping pad R-values, and FAA 100Wh power banks—GlowLifeFocus builds free interactive tools that verify what matters before checkout.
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
              href="/reviews/hepa-air-purifier-cadr-room-size-calculator"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition"
            >
              Calculate HEPA Room-Size CADR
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
              <p className="text-2xl font-black text-teal-300">23</p>
              <p className="text-xs text-slate-300 mt-0.5">Deep Guides &amp; Interactive Tools</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <p className="text-2xl font-black text-teal-300">35+</p>
              <p className="text-xs text-slate-300 mt-0.5">NSF, AHAM, ASTM &amp; NIH Specs</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <p className="text-2xl font-black text-teal-300">5-Yr</p>
              <p className="text-xs text-slate-300 mt-0.5">Refill &amp; Ownership TCO Math</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <p className="text-2xl font-black text-teal-300">0</p>
              <p className="text-xs text-slate-300 mt-0.5">Invented Star Scores</p>
            </div>
          </div>
        </div>
      </section>

      <section id="all-guides" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
              2026 Library &middot; 22 Interactive Buying Guides &amp; Calculators
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Filter by Category or Jump Straight to Verified Stores
            </h2>
          </div>
          <Link href="/editorial-policy" className="text-xs font-bold text-teal-700 hover:underline">
            How we verify specs &amp; disclosures &rarr;
          </Link>
        </div>

        <HomeDirectoryClient />
      </section>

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
              We anchor comparisons in NSF/ANSI registries, AHAM CADR rules, ASTM F3340 thermal metrics, NIH molar ratios, and optical VLT percentages.
            </p>
          </div>
          <div className="space-y-2">
            <Calculator className="w-6 h-6 text-teal-600" />
            <h3 className="font-bold text-slate-900 text-sm">22 Interactive Calculators</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Plug in your room dimensions, body weight, drawer clearance, or travel battery mAh to compute personalized fit and 5-year refill costs.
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

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-9 shadow-xs space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">Frequently Asked Questions</h2>
        <details className="group border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>How does GlowLifeFocus evaluate consumer products without paid ratings?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Every buying guide on GlowLifeFocus evaluates verifiable engineering and formulation specifications—such as NSF/ANSI contaminant standards, AHAM AC-1 CADR, ASTM F3340 R-values, mattress foam PCF density, textile weave GSM, and multi-year refill costs—rather than invented star scores or paid placements.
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
