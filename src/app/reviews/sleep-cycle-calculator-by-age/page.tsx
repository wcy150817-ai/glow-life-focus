import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Moon,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AffiliateCta } from "@/components/AffiliateCta";
import { SleepCycleCalculatorClient } from "./SleepCycleCalculatorClient";

export const metadata: Metadata = {
  title: "Sleep Cycle Calculator by Age (2026): Best Bedtime & Wake-Up",
  description:
    "Free sleep cycle calculator by age (AASM/NSF guidelines). Calculate your ideal bedtime or wake-up alarm across 90-minute REM cycles, sleep latency & caffeine cutoff.",
  alternates: {
    canonical: "https://www.glowlifefocus.com/reviews/sleep-cycle-calculator-by-age",
  },
};

const sleepSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Sleep Cycle Calculator by Age (2026): Optimal Bedtimes, 90-Minute REM Cycles & Caffeine Cutoff",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    author: { "@type": "Organization", name: "GlowLifeFocus Editorial Research" },
    publisher: { "@type": "Organization", name: "GlowLifeFocus" },
    mainEntityOfPage: "https://www.glowlifefocus.com/reviews/sleep-cycle-calculator-by-age",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Sleep Cycle Calculator by Age & Caffeine Cutoff Planner",
    url: "https://www.glowlifefocus.com/reviews/sleep-cycle-calculator-by-age",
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
        name: "How many 90-minute sleep cycles do adults need per night?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most adults aged 18 to 64 thrive on 5 to 6 complete 90-minute sleep cycles per night—equal to 7.5 to 9 hours of actual sleep—aligned with American Academy of Sleep Medicine (AASM) guidelines recommending at least 7 hours regularly.",
        },
      },
      {
        "@type": "Question",
        name: "Why do I feel groggy after 8 hours of sleep but refreshed after 7.5 hours?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Waking up in the middle of deep slow-wave sleep (Stage N3) triggers sleep inertia—heavy brain fog that can last 30 to 60 minutes. Timing your alarm at the end of a full ~90-minute cycle (such as 7.5 hours or 9 hours plus your fall-asleep buffer) wakes you during light sleep instead.",
        },
      },
      {
        "@type": "Question",
        name: "How many minutes should I add for falling asleep in a sleep cycle calculator?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Healthy adults typically take 10 to 20 minutes (average 15 minutes) to fall asleep—known as sleep onset latency. If you regularly need 25 to 35 minutes to drift off, adjust the latency slider above so your cycle targets stay accurate.",
        },
      },
      {
        "@type": "Question",
        name: "What time should I stop drinking coffee to protect deep sleep?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Caffeine has an average half-life of roughly 5 to 6 hours in healthy adults. A 200 mg iced coffee finished at 3:00 PM still leaves roughly 75–100 mg active in your system at 10:30 PM. Most sleep specialists advise stopping caffeine 8 to 10 hours before bedtime.",
        },
      },
    ],
  },
];

export default function SleepCycleCalculatorPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-slate-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sleepSchema) }}
      />

      {/* Breadcrumb */}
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
            Sleep Cycle Calculator by Age
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="w-3.5 h-3.5" /> Last updated: December 3, 2026
        </span>
      </nav>

      <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-600 leading-relaxed">
        <strong>Editorial &amp; Affiliate Disclosure:</strong> GlowLifeFocus earns commissions from qualifying purchases through clearly labeled partner links at no extra cost to you. Sleep-duration targets follow published American Academy of Sleep Medicine (AASM) &amp; National Sleep Foundation (NSF) guidelines for general educational planning—not clinical medical advice.
      </div>

      {/* Interactive Calculator FIRST (Above the fold!) */}
      <SleepCycleCalculatorClient />

      {/* Age-Based Sleep Chart */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Moon className="w-5 h-5 text-teal-600" />
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            Recommended Sleep Hours &amp; 90-Minute Cycles by Age (AASM &amp; NSF)
          </h1>
        </div>
        <p className="text-sm leading-relaxed">
          A single bedtime rule does not fit a 14-year-old teenager and a 45-year-old adult. Teenagers require 8 to 10 hours of sleep alongside a biologically delayed melatonin peak, whereas most adults need 7 to 9 hours (5 to 6 complete 90-minute cycles). Use the verified benchmark chart below alongside our interactive <strong>sleep cycle calculator by age</strong> above:
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-slate-200 text-slate-900 bg-slate-50">
                <th className="py-2.5 px-3 font-extrabold">Age Group</th>
                <th className="py-2.5 px-3 font-extrabold">Recommended Sleep / Night</th>
                <th className="py-2.5 px-3 font-extrabold">Optimal 90-Min Cycles</th>
                <th className="py-2.5 px-3 font-extrabold">Example Bedtime (6:30 AM Wake)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-2.5 px-3 font-bold text-slate-900">School Age (6–12 yrs)</td>
                <td className="py-2.5 px-3 font-mono text-teal-700 font-semibold">9 – 12 hours</td>
                <td className="py-2.5 px-3">6 – 7 cycles (9.0–10.5h)</td>
                <td className="py-2.5 px-3 font-mono">7:45 PM – 9:15 PM</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-slate-900">Teenager (13–17 yrs)</td>
                <td className="py-2.5 px-3 font-mono text-teal-700 font-semibold">8 – 10 hours</td>
                <td className="py-2.5 px-3">6 cycles (9.0h)</td>
                <td className="py-2.5 px-3 font-mono">9:15 PM</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-slate-900">Young Adult (18–25 yrs)</td>
                <td className="py-2.5 px-3 font-mono text-teal-700 font-semibold">7 – 9 hours</td>
                <td className="py-2.5 px-3">5 – 6 cycles (7.5–9.0h)</td>
                <td className="py-2.5 px-3 font-mono">9:15 PM or 10:45 PM</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-slate-900">Adult (26–64 yrs)</td>
                <td className="py-2.5 px-3 font-mono text-teal-700 font-semibold">7 – 9 hours</td>
                <td className="py-2.5 px-3">5 – 6 cycles (7.5–9.0h)</td>
                <td className="py-2.5 px-3 font-mono">9:15 PM or 10:45 PM</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-slate-900">Older Adult (65+ yrs)</td>
                <td className="py-2.5 px-3 font-mono text-teal-700 font-semibold">7 – 8 hours</td>
                <td className="py-2.5 px-3">5 cycles (7.5h)</td>
                <td className="py-2.5 px-3 font-mono">10:45 PM</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Sleep Architecture Explanation */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-sky-600" />
          <h2 className="text-lg sm:text-xl font-black text-slate-900">
            Inside a 90-Minute Sleep Cycle: Why Alarm Timing Matters
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-sky-50/60 border border-sky-100 space-y-1">
            <div className="font-extrabold text-sky-900">Stage N1 &amp; N2 — Light Sleep (~50% of night)</div>
            <p className="text-slate-600 leading-relaxed">
              Heart rate slows and core body temperature drops by ~1–2°F. Waking up during light sleep at the boundary of a cycle feels effortless and clear-headed.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-100 space-y-1">
            <div className="font-extrabold text-indigo-900">Stage N3 — Deep Slow-Wave Sleep (~15–20%)</div>
            <p className="text-slate-600 leading-relaxed">
              Physical tissue repair and growth hormone release peak in the first two cycles. An alarm going off during N3 causes severe morning grogginess (sleep inertia).
            </p>
          </div>
          <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-100 space-y-1">
            <div className="font-extrabold text-teal-900">REM Sleep — Dreaming &amp; Memory (~20–25%)</div>
            <p className="text-slate-600 leading-relaxed">
              REM episodes lengthen in your 4th, 5th, and 6th cycles right before morning—cutting sleep short to 6 hours disproportionately strips away REM recovery.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-100 space-y-1">
            <div className="font-extrabold text-amber-900">Sleep Onset Latency (10–20 min buffer)</div>
            <p className="text-slate-600 leading-relaxed">
              Never count &ldquo;getting into bed&rdquo; as minute zero of Cycle 1. Our calculator automatically adds your personal fall-asleep buffer so cycle math stays aligned.
            </p>
          </div>
        </div>
      </section>

      {/* Contextual Sleep Environment Partner Strip (Verified PartnerMatic Links) */}
      <section className="bg-white rounded-2xl border border-teal-200 p-6 shadow-xs space-y-3">
        <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
          <ShieldCheck className="w-4 h-4 text-teal-600" />
          <span>Evidence-Backed Sleep Environment Upgrades (Partner Links)</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-600">
          Struggling with a 30+ minute sleep onset latency or overheating between cycles? Pair consistent bedtimes with breathable cooling bedding and gentle evening relaxation:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <AffiliateCta
            href="https://pboost.me/NdqkfwF4"
            label="Explore YNM Cooling Bamboo Weighted Blankets"
            subtext="Breathable glass-bead pressure for faster wind-down"
            variant="bar"
          />
          <AffiliateCta
            href="https://pboost.me/odqd8FZ"
            label="Explore Farmhaven Magnesium Glycinate"
            subtext="Chelated evening magnesium without harsh oxide fillers"
            variant="bar"
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-lg sm:text-xl font-black text-slate-900">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {sleepSchema[2].mainEntity!.map((item) => (
            <div key={item.name} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <h3 className="text-sm font-extrabold text-slate-900">{item.name}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.acceptedAnswer.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Sleep & Wellness Guides on GlowLifeFocus */}
      <section className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-3">
        <div className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-teal-600" />
          <span>Related Sleep &amp; Recovery Calculators on GlowLifeFocus</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
          {[
            {
              href: "/reviews/magnesium-glycinate-vs-citrate-elemental-dose-calculator",
              title: "Magnesium Glycinate vs Citrate Elemental Dose Calculator",
            },
            {
              href: "/reviews/weighted-blanket-weight-chart-cooling-guide",
              title: "Weighted Blanket 10% Body-Weight Chart & Cooling Guide",
            },
            {
              href: "/reviews/hybrid-vs-memory-foam-mattress-guide",
              title: "Hybrid vs Memory Foam Mattress Coil Gauge & PCF Guide",
            },
            {
              href: "/reviews/percale-vs-sateen-vs-bamboo-sheets-guide",
              title: "Percale vs Sateen vs Bamboo Cooling Sheets GSM Guide",
            },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="p-3 rounded-xl bg-white border border-slate-200 hover:border-teal-400 text-slate-800 font-semibold flex items-center justify-between gap-2 transition"
            >
              <span>{link.title}</span>
              <ArrowRight className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
