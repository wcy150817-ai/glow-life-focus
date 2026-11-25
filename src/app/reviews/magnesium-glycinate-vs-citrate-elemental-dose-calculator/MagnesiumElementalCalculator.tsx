"use client";

import React, { useState } from "react";

type MgFormKey = "glycinate" | "citrate" | "oxide" | "buffered";

interface FormSpec {
  label: string;
  molarNote: string;
  yieldFraction: number;
  yieldPercentText: string;
  giBadge: string;
  giProfile: string;
}

const FORM_SPECS: Record<MgFormKey, FormSpec> = {
  glycinate: {
    label: "Pure Magnesium Glycinate ~14.1%",
    molarNote: "Anhydrous bisglycinate (~172.42 g/mol)",
    yieldFraction: 0.141,
    yieldPercentText: "14.1%",
    giBadge: "Gentle · Dipeptide Pathway",
    giProfile:
      "High GI tolerability. Amino-acid-chelated bisglycinate absorbs primarily via intestinal dipeptide channels rather than drawing osmotic water into the bowel lumen, minimizing loose-stool risk.",
  },
  citrate: {
    label: "Magnesium Citrate ~16.2%",
    molarNote: "Anhydrous trimagnesium dicitrate (~451.11 g/mol)",
    yieldFraction: 0.162,
    yieldPercentText: "16.2%",
    giBadge: "Moderate · Osmotic Effect",
    giProfile:
      "Water-soluble organic salt with reliable intestinal bioavailability, but unabsorbed citrate ions exert an osmotic water pull in the colon. Single servings above 250 mg increase mild laxative activity.",
  },
  oxide: {
    label: "Magnesium Oxide ~60.3%",
    molarNote: "Inorganic MgO (~40.30 g/mol)",
    yieldFraction: 0.603,
    yieldPercentText: "60.3%",
    giBadge: "Poor Uptake · Strong Laxative Load",
    giProfile:
      "High elemental weight density but low aqueous solubility per NIH ODS findings. Substantial unabsorbed MgO remains inside the GI tract, commonly triggering osmotic bowel movements rather than efficient cellular repletion.",
  },
  buffered: {
    label: "Buffered Glycinate+Oxide Blend",
    molarNote: "Commercial bisglycinate + MgO admixture (~28% blended yield)",
    yieldFraction: 0.28,
    yieldPercentText: "~28.0%",
    giBadge: "Mixed · Partial Oxide Load",
    giProfile:
      "Intermediate GI tolerance. Admixing compact 60.3% magnesium oxide cuts capsule count per dose, but the free oxide portion neutralizes stomach acid and reintroduces osmotic stool-softening effects.",
  },
};

export function MagnesiumElementalCalculator() {
  const [mgForm, setMgForm] = useState<MgFormKey>("glycinate");
  const [bottlePrice, setBottlePrice] = useState<number>(26);
  const [servingsCount, setServingsCount] = useState<number>(60);
  const [elemMg, setElemMg] = useState<number>(200);

  const spec = FORM_SPECS[mgForm];
  const totalElementalMgInBottle = Math.max(1, servingsCount * elemMg);
  const costPer100Mg = bottlePrice / (totalElementalMgInBottle / 100);
  const costPerServing = bottlePrice / servingsCount;

  // Stoichiometric minimum raw compound weight before capsule excipients
  const minCompoundMg = Math.round(elemMg / spec.yieldFraction);
  // Standard size-00 vegetarian capsule holds ~650-800 mg compacted powder (~750 mg practical ceiling)
  const minSize00Caps = Math.max(1, Math.ceil(minCompoundMg / 750));

  const exceedsNihUl = elemMg > 350;
  const ulDiff = elemMg - 350;
  const singleCapImpossible = (mgForm === "glycinate" || mgForm === "citrate") && minCompoundMg > 800;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          Elemental Magnesium Yield, Capsule Physics &amp; Cost-Per-100mg Calculator
        </h2>
        <p className="text-xs text-slate-500">
          Audit Supplement Facts compound math, minimum size-00 capsule count, NIH 350 mg/day supplemental UL, and true cost per 100 mg of elemental Mg.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="mgForm" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Magnesium Form on Label
          </label>
          <select
            id="mgForm"
            value={mgForm}
            onChange={(e) => setMgForm(e.target.value as MgFormKey)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-teal-600 focus:outline-none"
          >
            <option value="glycinate">Pure Magnesium Glycinate ~14.1%</option>
            <option value="citrate">Magnesium Citrate ~16.2%</option>
            <option value="oxide">Magnesium Oxide ~60.3%</option>
            <option value="buffered">Buffered Glycinate+Oxide Blend</option>
          </select>
          <p className="text-[11px] text-slate-500 mt-1">
            Stoichiometric basis: {spec.molarNote} &middot; Elemental Mg fraction: <strong>{spec.yieldPercentText}</strong>
          </p>
        </div>

        <div>
          <label htmlFor="bottlePrice" className="block text-xs font-semibold text-slate-600 mb-1">
            Bottle Price ($): <strong className="text-slate-900">${bottlePrice}</strong>
          </label>
          <input
            id="bottlePrice"
            type="range"
            min={12}
            max={55}
            step={1}
            value={bottlePrice}
            onChange={(e) => setBottlePrice(Number(e.target.value))}
            className="w-full accent-teal-600"
          />
          <div className="flex justify-between text-[11px] text-slate-400">
            <span>$12</span>
            <span>$55</span>
          </div>
        </div>

        <div>
          <label htmlFor="servingsCount" className="block text-xs font-semibold text-slate-600 mb-1">
            Total Servings per Bottle: <strong className="text-slate-900">{servingsCount} servings</strong>
          </label>
          <input
            id="servingsCount"
            type="range"
            min={30}
            max={120}
            step={5}
            value={servingsCount}
            onChange={(e) => setServingsCount(Number(e.target.value))}
            className="w-full accent-teal-600"
          />
          <div className="flex justify-between text-[11px] text-slate-400">
            <span>30</span>
            <span>120</span>
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="elemMg" className="block text-xs font-semibold text-slate-600 mb-1">
            Listed Elemental Mg per Serving (mg): <strong className="text-slate-900">{elemMg} mg elemental Mg</strong>
          </label>
          <input
            id="elemMg"
            type="range"
            min={100}
            max={420}
            step={5}
            value={elemMg}
            onChange={(e) => setElemMg(Number(e.target.value))}
            className="w-full accent-teal-600"
          />
          <div className="flex justify-between text-[11px] text-slate-400">
            <span>100 mg</span>
            <span>NIH Supplemental UL: 350 mg</span>
            <span>420 mg</span>
          </div>
        </div>
      </div>

      <div id="mgResult" className="space-y-4 pt-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-sm">
          <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-teal-900">Cost / 100 mg Elemental</p>
            <p className="text-2xl font-extrabold text-teal-950 mt-1">${costPer100Mg.toFixed(2)}</p>
            <p className="text-xs text-slate-600 mt-1">
              ${costPerServing.toFixed(2)}/serving &middot; {(totalElementalMgInBottle / 1000).toFixed(1)} g elemental/bottle
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-700">Min Compound Powder</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{minCompoundMg.toLocaleString()} mg</p>
            <p className="text-xs text-slate-500 mt-1">
              Requires &ge;{minSize00Caps} size-00 capsule{minSize00Caps > 1 ? "s" : ""} (~750 mg max fill)
            </p>
          </div>

          <div
            className={`rounded-xl p-4 border ${
              exceedsNihUl
                ? "bg-amber-50 border-amber-300 text-amber-950"
                : "bg-emerald-50/70 border-emerald-200 text-emerald-950"
            }`}
          >
            <p className="text-xs font-bold uppercase tracking-wide">NIH ODS 350 mg UL Check</p>
            <p className="text-lg font-extrabold mt-1">
              {exceedsNihUl ? `+${ulDiff} mg Over UL` : "Within 350 mg UL"}
            </p>
            <p className="text-xs opacity-90 mt-1">
              {exceedsNihUl
                ? "Exceeds the 350 mg/day NIH supplemental UL (ages 9+); verify clinician guidance."
                : `${Math.round((elemMg / 320) * 100)}% of 320 mg female / ${Math.round((elemMg / 420) * 100)}% of 420 mg male total RDA.`}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-700">GI Tolerance Profile</p>
            <p className="text-sm font-extrabold text-slate-900 mt-1">{spec.giBadge}</p>
            <p className="text-xs text-slate-600 mt-1 leading-snug">{spec.giProfile}</p>
          </div>
        </div>

        {singleCapImpossible ? (
          <div className="bg-rose-50/80 border border-rose-200 rounded-xl p-4 text-xs text-rose-950 leading-relaxed">
            <strong>Single-Capsule Label Physics Alert:</strong> Supplying <strong>{elemMg} mg</strong> of true elemental magnesium from {spec.label} requires at least <strong>{minCompoundMg.toLocaleString()} mg</strong> of raw active powder before flow agents (physically needing <strong>{minSize00Caps} standard size-00 capsules</strong>). Any bottle claiming &ldquo;400 mg&rdquo; or &ldquo;500 mg elemental pure magnesium glycinate&rdquo; inside <strong>1 capsule</strong> fails molar stoichiometry&mdash;it is either printing total compound weight (only ~56&ndash;71 mg actual elemental Mg) or buffering with magnesium oxide.
          </div>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-600 leading-relaxed">
            <strong>Capsule Fill Verification:</strong> At {spec.yieldPercentText} elemental density, {elemMg} mg of elemental magnesium requires ~{minCompoundMg.toLocaleString()} mg of raw {mgForm === "buffered" ? "blended powder" : "salt"}, fitting into roughly {minSize00Caps} standard size-00 capsule{minSize00Caps > 1 ? "s" : ""} (excluding cellulose shell and flow excipients).
          </div>
        )}
      </div>
    </div>
  );
}
