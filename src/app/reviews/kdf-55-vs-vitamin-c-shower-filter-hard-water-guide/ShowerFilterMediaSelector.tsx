"use client";

import React, { useState } from "react";

type DisinfectantType = "free_chlorine" | "chloramine" | "private_well";
type UsgsHardnessTier = "soft" | "moderate" | "hard" | "very_hard";

export function ShowerFilterMediaSelector() {
  const [disinfectantType, setDisinfectantType] = useState<DisinfectantType>("free_chlorine");
  const [dailyShowers, setDailyShowers] = useState<number>(2);
  const [usgsGpg, setUsgsGpg] = useState<UsgsHardnessTier>("hard");

  const safeShowers = Math.min(8, Math.max(1, Number.isFinite(dailyShowers) ? Math.round(dailyShowers) : 2));
  const gallonsPerShower = 16; // 2.0 GPM * 8 minutes
  const dailyGallons = safeShowers * gallonsPerShower;
  const annualGallons = dailyGallons * 365;

  let bestMedia = "";
  let mediaRationale = "";
  let ratedGallons = 10000;
  let maxCalendarMonths = 6.0;
  let unitRefillPrice = 32;

  if (disinfectantType === "free_chlorine") {
    bestMedia = "KDF-55 Copper-Zinc Redox + Coconut Shell Carbon";
    mediaRationale =
      "High-purity KDF-55 electrochemical granules excel at hot shower temperatures (95–115°F), converting free chlorine into benign soluble chloride ions while coconut carbon captures volatile organic odors.";
    ratedGallons = 10000;
    maxCalendarMonths = 6.0;
    unitRefillPrice = 32;
  } else if (disinfectantType === "chloramine") {
    bestMedia = "Ascorbic Acid / Sodium Ascorbate (Vitamin C Block)";
    mediaRationale =
      "At 2.0 GPM shower flow, KDF-55 lacks contact time to cleave ammonia-bound chloramine. Pharmaceutical-grade Vitamin C chemically neutralizes both chloramine and free chlorine on contact, though cartridges dissolve faster.";
    ratedGallons = 2000;
    maxCalendarMonths = 2.5;
    unitRefillPrice = 22;
  } else {
    bestMedia = "KDF-55 + Coconut Carbon (Paired With Whole-House Sediment/Iron Pre-Filter)";
    mediaRationale =
      "Copper-zinc redox helps oxidize trace soluble ferrous iron and sulfur odor better than Vitamin C blocks; heavy well iron (>1 ppm) requires whole-house filtration.";
    ratedGallons = 5000;
    maxCalendarMonths = 4.0;
    unitRefillPrice = 34;
  }

  const rawVolumeMonths = (ratedGallons / annualGallons) * 12;
  const estimatedLifespanMonths = Math.min(maxCalendarMonths, Math.max(0.5, Number(rawVolumeMonths.toFixed(1))));
  const cartridgesPerYear = Math.max(
    Math.ceil(12 / maxCalendarMonths),
    Math.ceil(annualGallons / ratedGallons)
  );
  const annualReplacementCost = cartridgesPerYear * unitRefillPrice;

  let scaleExpectationTitle = "";
  let scaleExpectationBody = "";
  let alertToneClass = "bg-slate-50 border-slate-200 text-slate-700";

  if (usgsGpg === "soft") {
    scaleExpectationTitle = "Soft Water (0–1 GPG / 0–17.1 ppm): Low Mineral Spotting";
    scaleExpectationBody =
      "Your tap supply carries minimal calcium and magnesium carbonates. An inline shower filter will directly address disinfectant dryness without needing supplementary limescale treatment.";
    alertToneClass = "bg-emerald-50/70 border-emerald-200 text-emerald-950";
  } else if (usgsGpg === "moderate") {
    scaleExpectationTitle = "Moderately Hard (1–3.5 GPG / 17.1–60 ppm): Mild Fixture Spotting Persists";
    scaleExpectationBody =
      "Neither KDF-55 nor Vitamin C lowers GPG mineral hardness. Expect noticeably less chlorine dryness on hair cuticles, while light mineral water spots on glass doors still require periodic vinegar or citric wiping.";
    alertToneClass = "bg-teal-50/70 border-teal-200 text-teal-950";
  } else if (usgsGpg === "hard") {
    scaleExpectationTitle = "Hard Water (3.5–7.0 GPG / 60–120 ppm): Soap Scum & Scale Will Continue";
    scaleExpectationBody =
      "Zero compact inline shower filters remove dissolved calcium or magnesium ions. Your filter will neutralize chlorine/chloramine oxidants, but pair it with a chelating wash (disodium EDTA or citric acid) to prevent mineral film on hair.";
    alertToneClass = "bg-amber-50 border-amber-200 text-amber-950";
  } else {
    scaleExpectationTitle = "Very Hard Water (7.0+ GPG / 120+ ppm): True Cation-Exchange Softener Required for Scale";
    scaleExpectationBody =
      "Screw-on KDF-55, Vitamin C, and multi-stage bead canisters deliver 0 GPG hardness reduction. White limescale crust on nozzles and glass will remain unchanged unless your home uses a salt-regenerated ion-exchange softener.";
    alertToneClass = "bg-rose-50 border-rose-200 text-rose-950";
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          Interactive Shower Filter Media &amp; Cartridge Lifespan Selector
        </h2>
        <p className="text-xs text-slate-500">
          Models cartridge exhaustion at standard 2.0 GPM &times; 8-minute showers (16 gallons per shower) using illustrative refill pricing.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="disinfectantType" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Municipal Disinfectant Type
          </label>
          <select
            id="disinfectantType"
            value={disinfectantType}
            onChange={(e) => setDisinfectantType(e.target.value as DisinfectantType)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value="free_chlorine">Free Chlorine (Standard Municipal)</option>
            <option value="chloramine">Chloramine (Chlorine + Ammonia)</option>
            <option value="private_well">Private Well (Iron &amp; Sulfur)</option>
          </select>
        </div>

        <div>
          <label htmlFor="dailyShowers" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Daily Household Showers (1–8)
          </label>
          <input
            id="dailyShowers"
            type="number"
            min={1}
            max={8}
            step={1}
            value={dailyShowers}
            onChange={(e) => {
              const parsed = parseInt(e.target.value, 10);
              setDailyShowers(Number.isNaN(parsed) ? 1 : Math.min(8, Math.max(1, parsed)));
            }}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-800 focus:border-teal-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="usgsGpg" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Local USGS Hardness Tier
          </label>
          <select
            id="usgsGpg"
            value={usgsGpg}
            onChange={(e) => setUsgsGpg(e.target.value as UsgsHardnessTier)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value="soft">Soft (0–1 GPG / 0–17.1 ppm)</option>
            <option value="moderate">Moderate (1–3.5 GPG / 17.1–60 ppm)</option>
            <option value="hard">Hard (3.5–7 GPG / 60–120 ppm)</option>
            <option value="very_hard">Very Hard (7+ GPG / 120+ ppm)</option>
          </select>
        </div>
      </div>

      <div id="showerResult" className="space-y-4 pt-1">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 sm:col-span-1">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-800">Best Filter Media</p>
            <p className="font-extrabold text-slate-900 mt-1 leading-snug">{bestMedia}</p>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{mediaRationale}</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600">Est. Cartridge Lifespan</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {estimatedLifespanMonths} {estimatedLifespanMonths === 1 ? "month" : "months"}
            </p>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              {dailyGallons} gal/day ({annualGallons.toLocaleString()} gal/yr) across {safeShowers} daily{" "}
              {safeShowers === 1 ? "shower" : "showers"} at 16 gal each
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600">Annual Replacement Cost</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">${annualReplacementCost}/yr</p>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Illustrative {cartridgesPerYear} {cartridgesPerYear === 1 ? "cartridge" : "cartridges"}/yr at ~${unitRefillPrice} per refill ({ratedGallons.toLocaleString()}-gal rated pod)
            </p>
          </div>
        </div>

        <div className={`rounded-xl border p-4 space-y-1 ${alertToneClass}`}>
          <p className="text-xs font-extrabold uppercase tracking-wider">
            Hard-Water Scale Expectation &middot; {scaleExpectationTitle}
          </p>
          <p className="text-xs sm:text-sm leading-relaxed">{scaleExpectationBody}</p>
        </div>
      </div>
    </div>
  );
}
