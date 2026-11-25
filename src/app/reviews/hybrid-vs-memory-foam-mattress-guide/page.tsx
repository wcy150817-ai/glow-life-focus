import type { Metadata } from "next";
import { MattressFirmnessSelector } from "./MattressFirmnessSelector";
import { AffiliateCta } from "@/components/AffiliateCta";

export const metadata: Metadata = {
  title: "Hybrid vs All-Foam Mattress Buying Guide: Coil Gauge, Foam Density & Firmness",
  description:
    "Compare pocketed coil hybrid vs memory foam mattresses by airflow, motion isolation, foam density (PCF), and sleeper body weight.",
  alternates: {
    canonical: "https://www.glowlifefocus.com/reviews/hybrid-vs-memory-foam-mattress-guide",
  },
};

export default function MattressGuidePage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8 text-slate-700 leading-relaxed">
      <p className="text-xs text-slate-500 bg-slate-100 px-3.5 py-2 rounded-lg">
        <strong>Disclosure:</strong> This specification guide includes partner links. GlowLifeFocus may receive a referral commission at no additional cost to you. Check current trial windows and return terms on each official store.
      </p>

      <header className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700">Sleep &amp; Ergonomics</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          Hybrid vs All-Foam Mattresses: Coil Gauge, Foam Density &amp; Sleeper Fit
        </h1>
        <p className="text-base text-slate-600">
          Choosing between an all-foam mattress and a pocketed-coil hybrid comes down to three engineering specs: heat dissipation through the support core, perimeter edge support, and foam density measured in pounds per cubic foot (PCF).
        </p>
      </header>

      <MattressFirmnessSelector />

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Structural Comparison: All-Foam vs Pocketed Hybrid</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Metric</th>
                <th className="p-3.5">All-Foam (Memory / Polyfoam)</th>
                <th className="p-3.5">Pocketed Coil Hybrid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-medium text-slate-900">Support Core Airflow</td>
                <td className="p-3.5">Moderate (relies on open-cell gel or perforations)</td>
                <td className="p-3.5">High (convective airflow between 6&quot;–8&quot; steel coils)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-slate-900">Motion Isolation for Couples</td>
                <td className="p-3.5">Very high viscoelastic damping</td>
                <td className="p-3.5">Good when coils are individually wrapped</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-slate-900">Edge Support &amp; Heavy-Sleeper Durability</td>
                <td className="p-3.5">Can compress faster over 230 lbs unless 1.8+ PCF base</td>
                <td className="p-3.5">Stronger perimeter steel gauge resists sagging</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Compare Official Mattress &amp; Breathable Bedding Stores</h2>
        <p className="text-sm text-slate-600">
          Pair zoned hybrid or foam mattresses with breathable percale or bamboo-viscose sheet weaves to reduce nighttime heat retention:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <AffiliateCta
            href="https://app.partnermatic.com/track/1ebfKNisx834DbuEY3PNCtESuFnu_bR_a60Dih_aMWd5YklvuCPyAX2kMl3V_ahsK6eLXZOo6nqbrA1AIl2tY_aHDrteU94jpO68narT7YW_appw_c_c?url=https%3A%2F%2Fwww.casper.com"
            label="Compare Hybrid & Foam Mattresses at Casper"
          />
          <AffiliateCta
            href="https://app.partnermatic.com/track/547e_a4fesfVpw3_aUutzyu27BtHCr1kr4Dwpmye6IVaDT2rKbfaX5o"
            label="Shop Sheet Sets & Comforters at Linens & Hutch"
            variant="secondary"
          />
        </div>
      </section>
    </article>
  );
}
