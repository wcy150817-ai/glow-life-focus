"use client";

import React, { useState } from "react";

type CropKey = "lettuce" | "basil" | "fruiting";

type CropSpec = {
  key: CropKey;
  label: string;
  ppfdRange: string;
  ppfdMidpoint: number;
  dliRange: string;
  dliMin: number;
  dliMax: number;
  phWindow: string;
  ecWindow: string;
  ppm500Window: string;
  idealHoursNote: string;
  clearanceInches: string;
  pruningProtocol: string;
  minRecommendedWatts: number;
};

const CROP_SPECS: Record<CropKey, CropSpec> = {
  lettuce: {
    key: "lettuce",
    label: "Leafy Lettuce & Greens",
    ppfdRange: "150–250 µmol/m²/s",
    ppfdMidpoint: 200,
    dliRange: "14–17 mol/m²/day",
    dliMin: 14,
    dliMax: 17,
    phWindow: "5.5–6.5 (target ~6.0)",
    ecWindow: "0.8–1.6 mS/cm",
    ppm500Window: "400–800 ppm (500-scale)",
    idealHoursNote: "14–18h photoperiod; keep DLI at or below 17 to avoid inner-leaf tip-burn",
    clearanceInches: "4–6 in (10–15 cm) above rosette",
    pruningProtocol:
      "Harvest outer mature leaves first (cut-and-come-again) rather than clear-cutting the crown, and maintain gentle kitchen airflow across inner heart leaves so rapid transpiration can transport calcium without brown edge tip-burn.",
    minRecommendedWatts: 18,
  },
  basil: {
    key: "basil",
    label: "Culinary Basil & Mint",
    ppfdRange: "200–300 µmol/m²/s",
    ppfdMidpoint: 250,
    dliRange: "12–18 mol/m²/day",
    dliMin: 12,
    dliMax: 18,
    phWindow: "5.5–6.0",
    ecWindow: "1.0–1.6 mS/cm",
    ppm500Window: "500–800 ppm (500-scale)",
    idealHoursNote: "14–16h photoperiod with mandatory 8–10h dark rest for night respiration",
    clearanceInches: "4–6 in (10–15 cm) above top node",
    pruningProtocol:
      "Snip the central main stem 1/4 inch above the third true leaf pair once seedlings reach 5–6 inches tall. Topping breaks apical dominance, forces two lateral branches per cut, keeps the canopy flat under the LED array, and delays bitter flower-spike bolting.",
    minRecommendedWatts: 22,
  },
  fruiting: {
    key: "fruiting",
    label: "Dwarf Cherry Tomatoes & Peppers",
    ppfdRange: "300–450+ µmol/m²/s",
    ppfdMidpoint: 375,
    dliRange: "18–26+ mol/m²/day",
    dliMin: 18,
    dliMax: 26,
    phWindow: "5.8–6.3",
    ecWindow: "1.8–2.8 mS/cm (bloom)",
    ppm500Window: "900–1,400 ppm bloom (600–800 veg)",
    idealHoursNote: "16–18h photoperiod + elevated potassium & calcium bloom nutrition",
    clearanceInches: "5–8 in (13–20 cm) above upper blossoms",
    pruningProtocol:
      "Plant only 2–4 micro-dwarf fruiting pods on a 12-pod deck and cap all empty holes to preserve light penetration and root volume. Gently tap open flower clusters daily to vibrate pollen indoors, and switch to higher-potassium/calcium bloom feed once buds appear.",
    minRecommendedWatts: 34,
  },
};

export function HydroponicDliCostCalculator() {
  const [ledWatts, setLedWatts] = useState<number>(24);
  const [lightHours, setLightHours] = useState<number>(16);
  const [kwhRate, setKwhRate] = useState<number>(0.16);
  const [cropType, setCropType] = useState<CropKey>("basil");

  const safeWatts = Math.min(60, Math.max(10, ledWatts));
  const safeHours = Math.min(18, Math.max(12, lightHours));
  const darkHours = 24 - safeHours;

  // Verified electricity formula: Monthly kWh = (Actual_LED_Watts * Hours_Per_Day * 30) / 1000
  const monthlyKwh = (safeWatts * safeHours * 30) / 1000;
  const annualKwh = (safeWatts * safeHours * 365) / 1000;
  const monthlyCost = monthlyKwh * kwhRate;
  const annualCost = annualKwh * kwhRate;

  const crop = CROP_SPECS[cropType];

  // DLI = PPFD * Photoperiod_Hours * 0.0036
  const midpointDli = crop.ppfdMidpoint * safeHours * 0.0036;
  const requiredPpfdMin = Math.round(crop.dliMin / (safeHours * 0.0036));
  const requiredPpfdMax = Math.round(crop.dliMax / (safeHours * 0.0036));

  let wattageAdvisory =
    "Panel wattage aligns well with standard 6-to-12-pod countertop canopy geometry when kept 4–6 inches above foliage.";
  if (cropType === "fruiting" && safeWatts < crop.minRecommendedWatts) {
    wattageAdvisory = `At ${safeWatts}W actual draw, photon output is modest for fruiting nightshades—limit the deck to 1–2 central micro-dwarf plants and hold the hood 5 inches from upper leaves, or step up to a 36W–60W system.`;
  } else if (cropType === "lettuce" && safeWatts >= 40 && safeHours >= 17) {
    wattageAdvisory = `High ${safeWatts}W output over ${safeHours}h/day can push center-canopy DLI above 17 mol/m²/day—raise the LED mast to 6–8 inches or trim photoperiod to 15–16h if inner lettuce leaves show brown calcium tip-burn.`;
  } else if (safeWatts < crop.minRecommendedWatts) {
    wattageAdvisory = `Compact ${safeWatts}W herb hoods deliver best leaf density when held close (4 inches above tops) with aggressive pruning so tall stems do not shade neighboring pods.`;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          Interactive LED Monthly kWh, Canopy PPFD/DLI &amp; Reservoir EC Calculator
        </h2>
        <p className="text-xs text-slate-500">
          Model real wall-draw electricity cost alongside controlled-environment Daily Light Integral (DLI = PPFD &times; Hours &times; 0.0036) and hydroponic nutrient targets.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="ledWatts"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            LED Panel Actual Draw (10–60 Watts): <strong>{safeWatts} W</strong>
          </label>
          <input
            id="ledWatts"
            type="range"
            min={10}
            max={60}
            step={1}
            value={safeWatts}
            onChange={(e) => setLedWatts(Number(e.target.value))}
            className="w-full accent-teal-600"
          />
        </div>

        <div>
          <label
            htmlFor="lightHours"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Daily Photoperiod Hours (12–18 h):{" "}
            <strong>
              {safeHours} h on / {darkHours} h dark
            </strong>
          </label>
          <input
            id="lightHours"
            type="range"
            min={12}
            max={18}
            step={1}
            value={safeHours}
            onChange={(e) => setLightHours(Number(e.target.value))}
            className="w-full accent-teal-600"
          />
        </div>

        <div>
          <label
            htmlFor="kwhRate"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Local Electricity Rate ($/kWh)
          </label>
          <select
            id="kwhRate"
            value={kwhRate}
            onChange={(e) => setKwhRate(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value={0.12}>$0.12 / kWh (Low-Rate Hydro &amp; Midwest Tier)</option>
            <option value={0.16}>$0.16 / kWh (U.S. Residential Baseline)</option>
            <option value={0.24}>$0.24 / kWh (Northeast &amp; Mid-Tier Utility)</option>
            <option value={0.35}>$0.35 / kWh (High-Rate Coastal &amp; Peak TOU)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="cropType"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Primary Hydroponic Crop
          </label>
          <select
            id="cropType"
            value={cropType}
            onChange={(e) => setCropType(e.target.value as CropKey)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value="lettuce">Leafy Lettuce &amp; Greens</option>
            <option value="basil">Culinary Basil &amp; Mint</option>
            <option value="fruiting">Dwarf Cherry Tomatoes &amp; Peppers</option>
          </select>
        </div>
      </div>

      <div id="hydroResult" className="space-y-4 pt-1">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-teal-50/80 border border-teal-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-teal-800">
              Monthly &amp; Annual Electricity
            </p>
            <p className="text-2xl font-extrabold text-teal-950 mt-1">
              ${monthlyCost.toFixed(2)} / mo
            </p>
            <p className="text-xs text-teal-900/90 mt-1">
              <strong>{monthlyKwh.toFixed(2)} kWh/mo</strong> &middot;{" "}
              {annualKwh.toFixed(1)} kWh/yr (~${annualCost.toFixed(2)}/yr illustrative)
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Target Canopy PPFD &amp; DLI
            </p>
            <p className="text-lg font-extrabold text-slate-900 mt-1">
              {crop.ppfdRange}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Target DLI: <strong>{crop.dliRange}</strong> (at {safeHours}h, {crop.ppfdMidpoint}{" "}
              &mu;mol/m&sup2;/s = <strong>{midpointDli.toFixed(1)} DLI</strong>; needs{" "}
              {requiredPpfdMin}–{requiredPpfdMax} &mu;mol/m&sup2;/s)
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Optimal Reservoir pH &amp; EC
            </p>
            <p className="text-lg font-extrabold text-slate-900 mt-1">
              EC {crop.ecWindow}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              <strong>pH {crop.phWindow}</strong> &middot; {crop.ppm500Window}
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm text-slate-700 space-y-1.5 leading-relaxed">
          <p className="font-bold text-slate-900">
            Light-Height &amp; Canopy Pruning Tip ({crop.label} &middot; {crop.clearanceInches}):
          </p>
          <p>{crop.pruningProtocol}</p>
          <p className="text-xs text-teal-800 font-medium">
            <strong>Schedule &amp; Wattage Check:</strong> {crop.idealHoursNote}. {wattageAdvisory}
          </p>
        </div>
      </div>
    </div>
  );
}
