"use client";

import React, { useState } from "react";

const ACTIVES = [
  { id: "retinol", label: "Retinol / Retinaldehyde" },
  { id: "vitc", label: "L-Ascorbic Acid (Pure Vitamin C)" },
  { id: "aha_bha", label: "AHA / BHA Exfoliating Acids" },
  { id: "niacinamide", label: "Niacinamide (4%–10%)" },
  { id: "bpo", label: "Benzoyl Peroxide" },
  { id: "peptides", label: "Copper / Signal Peptides" },
];

function evaluatePair(a: string, b: string): { status: string; advice: string } {
  const pair = [a, b].sort().join("+");
  if (a === b) {
    return {
      status: "Redundant Single Active",
      advice: "Avoid stacking two separate products with the same primary active in one session to prevent barrier irritation.",
    };
  }
  const conflicts: Record<string, { status: string; advice: string }> = {
    "aha_bha+retinol": {
      status: "Alternate Nights Recommended",
      advice: "Combining low-pH exfoliating acids (pH 3.2–3.8) with retinoids in the same evening increases transepidermal water loss and redness. Use acids 1–2 nights per week and retinoids on separate evenings.",
    },
    "bpo+retinol": {
      status: "Split AM / PM (Oxidation Risk)",
      advice: "Benzoyl peroxide can oxidize standard retinol on contact unless micro-encapsulated. Apply benzoyl peroxide cleanser/treatment in the morning and retinol at night.",
    },
    "aha_bha+peptides": {
      status: "Separate Routines (pH Hydrolysis)",
      advice: "Direct low-pH glycolic or salicylic acid layers can destabilize delicate copper peptides. Pair peptides with hydrating serums in the opposite routine.",
    },
    "retinol+vitc": {
      status: "Best Split: Vitamin C (AM) + Retinol (PM)",
      advice: "Pure L-ascorbic acid performs best under morning broad-spectrum SPF as an antioxidant shield, while UV-sensitive retinol belongs in your evening routine.",
    },
  };
  return (
    conflicts[pair] || {
      status: "Compatible in Same Routine",
      advice: "Formulation literature shows good pH and stability compatibility. Apply thinnest water-based serum first, wait 60 seconds, then seal with moisturizer and broad-spectrum SPF 30+ in the morning.",
    }
  );
}

export function SkincareRoutineBuilder() {
  const [first, setFirst] = useState("vitc");
  const [second, setSecond] = useState("niacinamide");
  const res = evaluatePair(first, second);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">
        Interactive Active Ingredient Layering Checker
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="actFirst" className="block text-xs font-semibold text-slate-600 mb-1">
            Primary Active Serum
          </label>
          <select
            id="actFirst"
            value={first}
            onChange={(e) => setFirst(e.target.value)}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white"
          >
            {ACTIVES.map((x) => (
              <option key={x.id} value={x.id}>{x.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="actSecond" className="block text-xs font-semibold text-slate-600 mb-1">
            Secondary Active Treatment
          </label>
          <select
            id="actSecond"
            value={second}
            onChange={(e) => setSecond(e.target.value)}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white"
          >
            {ACTIVES.map((x) => (
              <option key={x.id} value={x.id}>{x.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div id="skincareResult" className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-1.5">
        <p className="text-sm font-extrabold text-teal-900">{res.status}</p>
        <p className="text-sm text-slate-700 leading-relaxed">{res.advice}</p>
      </div>
    </div>
  );
}
