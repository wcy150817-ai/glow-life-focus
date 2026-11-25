import type { Metadata } from "next";
import { WaterFilterCostCalculator } from "./WaterFilterCostCalculator";
import { AffiliateCta } from "@/components/AffiliateCta";

export const metadata: Metadata = {
  title: "Water Filter Pitcher vs Under-Sink Carbon vs Reverse Osmosis: 5-Year Cost & NSF Guide",
  description:
    "Compare NSF/ANSI 42, 53, 58 & 401 certifications and calculate 5-year replacement cartridge costs across pitchers, under-sink filters, and RO systems.",
  alternates: {
    canonical: "https://www.glowlifefocus.com/reviews/water-filter-pitcher-vs-under-sink-ro",
  },
};

export default function WaterFilterGuidePage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8 text-slate-700 leading-relaxed">
      <p className="text-xs text-slate-500 bg-slate-100 px-3.5 py-2 rounded-lg">
        <strong>Disclosure:</strong> This buying guide includes partner referral links. GlowLifeFocus may earn a commission at no extra cost to you. Always verify exact NSF/ANSI model certifications on the official NSF registry or manufacturer spec sheet.
      </p>

      <header className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700">Home &amp; Water Filtration</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          Pitcher vs Under-Sink Carbon vs Reverse Osmosis: NSF Standards &amp; 5-Year Cost
        </h1>
        <p className="text-base text-slate-600">
          Entry-level filter pitchers look inexpensive at checkout, but 40-gallon granular activated carbon cartridges add up rapidly for families of three or more—often exceeding the 5-year ownership cost of high-capacity under-sink multi-stage systems.
        </p>
      </header>

      <WaterFilterCostCalculator />

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Decoding NSF/ANSI Filtration Standards</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Standard</th>
                <th className="p-3.5">Primary Target Contaminants</th>
                <th className="p-3.5">Typical Filter Media</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-medium text-slate-900">NSF/ANSI 42</td>
                <td className="p-3.5">Aesthetic chlorine taste, odor, and particulate class</td>
                <td className="p-3.5">Granular activated carbon (pitchers &amp; fridge filters)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-slate-900">NSF/ANSI 53 &amp; 401</td>
                <td className="p-3.5">Lead, cysts, VOCs, PFAS (PFOA/PFOS), trace pharmaceuticals</td>
                <td className="p-3.5">Solid catalytic carbon block + ion exchange</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-slate-900">NSF/ANSI 58</td>
                <td className="p-3.5">Total dissolved solids (TDS), fluoride, hexavalent chromium, nitrates</td>
                <td className="p-3.5">Reverse osmosis semi-permeable membrane</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Compare Certified Under-Sink &amp; Whole-House Systems</h2>
        <p className="text-sm text-slate-600">
          Review official contaminant performance data sheets and replacement filter subscription pricing direct from the manufacturer:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <AffiliateCta
            href="https://app.partnermatic.com/track/449betXAA924PyCxx6DhBoPcswcdRErVxxxzEcPfV2ga2NdfgvJVoBM"
            label="Explore Certified Water Filtration Systems at Aquasana"
          />
        </div>
      </section>
    </article>
  );
}
