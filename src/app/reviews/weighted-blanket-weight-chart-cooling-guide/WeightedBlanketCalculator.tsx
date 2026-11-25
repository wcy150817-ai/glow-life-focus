"use client";

import React, { useState } from "react";

type SleepTemp = "hot" | "neutral" | "cold";
type PressurePref = "gentle" | "standard" | "firm";

const STANDARD_TIERS = [10, 12, 15, 20, 25] as const;

export function WeightedBlanketCalculator() {
  const [bodyWeightLbs, setBodyWeightLbs] = useState<number>(155);
  const [sleepTemp, setSleepTemp] = useState<SleepTemp>("hot");
  const [pressurePref, setPressurePref] = useState<PressurePref>("standard");

  const multiplier =
    pressurePref === "gentle" ? 0.08 : pressurePref === "firm" ? 0.12 : 0.1;
  const rawTargetLbs = bodyWeightLbs * multiplier;

  // Occupational therapy heuristic: choose nearest standard tier while rounding down when between tiers
  const lowerOrEqualTiers = STANDARD_TIERS.filter(
    (tier) => tier <= rawTargetLbs + 0.25
  );
  const recommendedTier =
    lowerOrEqualTiers.length > 0
      ? lowerOrEqualTiers[lowerOrEqualTiers.length - 1]
      : STANDARD_TIERS[0];

  const effectivePct = ((recommendedTier / bodyWeightLbs) * 100).toFixed(1);

  const constructionSpec =
    sleepTemp === "hot"
      ? {
          title: "Chunky Open-Knit Cotton Weave (or Bamboo Viscose + Glass Micro-Beads)",
          detail:
            "Open-loop 100% braided cotton yarn relies on yarn mass alone with zero internal pockets or polyester batting, allowing continuous convective heat escape above 70°F. If you prefer a smooth sheet drape, choose a 300-TC bamboo viscose shell filled with 0.8–1.0 mm micro-glass beads.",
        }
      : sleepTemp === "neutral"
      ? {
          title: "Bamboo Viscose or Crisp Cotton Percale (4×4″ Glass Micro-Bead Grid)",
          detail:
            "A breathable plain-weave cotton percale or bamboo lyocell shell stitched into 4×4-inch baffles keeps high-density micro-glass beads evenly distributed without plastic pellet rustle or humidity buildup in 66–70°F bedrooms.",
        }
      : {
          title: "Cotton Percale Glass-Bead Core + Removable Duvet Cover",
          detail:
            "Pair a silent 4×4-inch micro-glass bead cotton core with an 8-tie or 12-tie removable cotton or brushed duvet cover to retain gentle warmth below 66°F while letting you launder the outer shell weekly without overloading your washer drum.",
        };

  const footprintAdvice =
    recommendedTier >= 20
      ? "Select a single-sleeper 48×78″ or 60×80″ top-of-bed footprint—avoid oversized 80×87″ King drapes for solo sleep. Overhang hanging down the sides of a Queen or King mattress acts as a gravity lever, pulling a 20–25 lb blanket toward the floor and concentrating drag across your ankles."
      : "Size for your body rather than your mattress frame: a 48×72″ personal throw keeps 100% of the blanket's mass balanced atop the mattress surface instead of draping over the bed rails and sliding off overnight. Couples with different body weights should use two individual throws rather than sharing one King blanket.";

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <div className="space-y-1">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900">
          Single-Sleeper Weighted Blanket Weight &amp; Cooling Calculator
        </h2>
        <p className="text-xs text-slate-500">
          Models the 8%&ndash;12% occupational therapy Deep Pressure Stimulation (DPS) heuristic for independent adult sleepers and rounds down when between commercial weight tiers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="bodyWeightLbs"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Adult Body Weight: <strong className="text-teal-700">{bodyWeightLbs} lbs</strong>
          </label>
          <input
            id="bodyWeightLbs"
            type="range"
            min={90}
            max={280}
            step={5}
            value={bodyWeightLbs}
            onChange={(e) => setBodyWeightLbs(Number(e.target.value))}
            className="w-full accent-teal-600 mt-1.5"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1">
            <span>90 lbs</span>
            <span>185 lbs</span>
            <span>280 lbs</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="sleepTemp"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Bedroom Climate / Sleep Temp
          </label>
          <select
            id="sleepTemp"
            value={sleepTemp}
            onChange={(e) => setSleepTemp(e.target.value as SleepTemp)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm font-medium text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value="hot">Hot Sleeper (&gt;70&deg;F)</option>
            <option value="neutral">Neutral (66&ndash;70&deg;F)</option>
            <option value="cold">Cold Sleeper (&lt;66&deg;F)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="pressurePref"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Pressure Preference
          </label>
          <select
            id="pressurePref"
            value={pressurePref}
            onChange={(e) => setPressurePref(e.target.value as PressurePref)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm font-medium text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value="gentle">Gentle (8% Body Weight)</option>
            <option value="standard">Standard (10% OT Heuristic)</option>
            <option value="firm">Firm Contour (12% Body Weight)</option>
          </select>
        </div>
      </div>

      <div
        id="blanketResult"
        className="rounded-xl border border-teal-200 bg-teal-50/60 p-4 sm:p-5 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-teal-200 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
              Recommended Tier
            </p>
            <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              {recommendedTier} lbs
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Exact target: {rawTargetLbs.toFixed(1)} lbs ({effectivePct}% actual ratio)
            </p>
          </div>

          <div className="sm:col-span-2 bg-white rounded-xl border border-slate-200 p-4 space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-800">
              Ideal Cooling &amp; Fill Construction
            </p>
            <p className="text-sm font-extrabold text-slate-900">
              {constructionSpec.title}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              {constructionSpec.detail}
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-amber-50/90 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-950 leading-relaxed">
          <strong>Mattress Overhang &amp; Sharing Check:</strong> {footprintAdvice}
        </div>
      </div>
    </div>
  );
}
