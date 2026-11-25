import type { Metadata } from "next";
import { SkincareRoutineBuilder } from "./SkincareRoutineBuilder";
import { AffiliateCta } from "@/components/AffiliateCta";

export const metadata: Metadata = {
  title: "Daily Skincare Active Layering & pH Compatibility Guide (2026)",
  description:
    "Check which skincare actives (Retinol, Vitamin C, AHA/BHA, Niacinamide, Peptides) can be layered safely and how to schedule AM vs PM routines.",
  alternates: {
    canonical: "https://www.glowlifefocus.com/reviews/daily-skincare-ingredient-checker",
  },
};

export default function SkincareCheckerPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8 text-slate-700 leading-relaxed">
      <p className="text-xs text-slate-500 bg-slate-100 px-3.5 py-2 rounded-lg">
        <strong>Disclosure:</strong> This specification guide contains partner referral links. GlowLifeFocus may earn a commission at no extra cost to you. Always patch-test new actives and consult a board-certified dermatologist for clinical skin conditions.
      </p>

      <header className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700">Beauty &amp; Formulation Chemistry</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          Daily Skincare Active Layering &amp; pH Compatibility Guide
        </h1>
        <p className="text-base text-slate-600">
          Most compromised skin barriers come not from a single bad product, but from stacking incompatible low-pH exfoliants, oxidizers, and retinoids in the same evening. Use the interactive checker below to map a stable AM/PM schedule.
        </p>
      </header>

      <SkincareRoutineBuilder />

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">pH Ranges &amp; Stability Rules Across Popular Actives</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Active Class</th>
                <th className="p-3.5">Typical Formulation pH</th>
                <th className="p-3.5">Ideal Timing</th>
                <th className="p-3.5">Avoid Same-Session Pairing With</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-medium text-slate-900">Pure L-Ascorbic Acid (10%–20%)</td>
                <td className="p-3.5">pH 2.8 – 3.5</td>
                <td className="p-3.5">Morning (under SPF)</td>
                <td className="p-3.5">Benzoyl peroxide, strong evening retinoids</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-slate-900">AHA / BHA Acids (Glycolic / Salicylic)</td>
                <td className="p-3.5">pH 3.2 – 4.0</td>
                <td className="p-3.5">Evening (1–3x weekly)</td>
                <td className="p-3.5">Retinoids, copper peptides</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-slate-900">Niacinamide (4%–5%)</td>
                <td className="p-3.5">pH 5.5 – 6.5</td>
                <td className="p-3.5">AM or PM</td>
                <td className="p-3.5">Generally universal; avoid &gt;10% if flushing occurs</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-slate-900">Retinol / Retinaldehyde</td>
                <td className="p-3.5">pH 5.5 – 6.0</td>
                <td className="p-3.5">Evening only</td>
                <td className="p-3.5">Unencapsulated benzoyl peroxide, AHA/BHA peels</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Where to Compare Verified Formulations &amp; Body Care</h2>
        <p className="text-sm text-slate-600">
          Look for opaque airless pumps or amber UV-protective glass when buying L-ascorbic acid or retinol serums, and verify full INCI ingredient lists on official storefronts before checkout:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <AffiliateCta
            href="https://app.partnermatic.com/track/175di_aUTf1T2oQj4nuqB0Xzc8WC06mTuiTENrNC_aad32L6Y7EZvSY"
            label="Browse K-Beauty Serums & Sunscreens at Olive Young Global"
          />
          <AffiliateCta
            href="https://app.partnermatic.com/track/3023SjuZYxI8zg3HYQ7eak1kWfnHwPNgudn69oOg_bA8YdJo9av28KD"
            label="Explore Bath & Body Collections at Molton Brown"
            variant="secondary"
          />
        </div>
      </section>
    </article>
  );
}
