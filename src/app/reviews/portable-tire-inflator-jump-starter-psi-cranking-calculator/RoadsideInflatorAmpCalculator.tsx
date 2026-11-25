"use client";

import React, { useState } from "react";

type VehicleClassKey = "sedan" | "suv" | "truck";
type EngineClassKey = "gas4" | "gas68" | "diesel" | "ev";

interface TireRecommendation {
  minAirflow: string;
  fillBenchmark: string;
  dutyBadge: string;
  dutyBadgeStyle: string;
  dutyWarning: string;
}

interface EngineRecommendation {
  trueCrankingAmps: string;
  peakTierNote: string;
  packSpecNote: string;
  winterTip: string;
}

const TIRE_SPECS: Record<VehicleClassKey, TireRecommendation> = {
  sedan: {
    minAirflow: "20–28 LPM (0.7–1.0 CFM)",
    fillBenchmark: "Est. ~45–75 sec per tire for a 5 PSI seasonal top-off (27 to 32 PSI)",
    dutyBadge: "Low Thermal Load (Fits 8–10 Min Duty Window)",
    dutyBadgeStyle: "bg-emerald-50 text-emerald-900 border-emerald-300",
    dutyWarning:
      "Topping off four 195–215mm passenger tires by 4–6 PSI takes ~3–5 minutes total, staying well inside a compact cordless pump's 5–10 minute continuous thermal duty cycle. Pause 10–15 minutes to cool PTFE piston rings only after inflating a flat tire from near-zero PSI.",
  },
  suv: {
    minAirflow: "28–38 LPM (1.0–1.35 CFM)",
    fillBenchmark: "Est. ~70–105 sec per tire for a 6 PSI seasonal top-off (29 to 35 PSI)",
    dutyBadge: "Moderate Thermal Load (Monitor 10-Min Duty Limit)",
    dutyBadgeStyle: "bg-amber-50 text-amber-900 border-amber-300",
    dutyWarning:
      "Four 235–255mm crossover or mid-SUV tires require ~5–7 minutes of cumulative pumping for seasonal cold-snap adjustments. Ultra-small 15–18 LPM pocket inflators risk hitting thermal shutoff on tire #4; step up to a fan-cooled 30+ LPM cordless cylinder or rest 10 minutes after two tires.",
  },
  truck: {
    minAirflow: "45–70+ LPM (1.6–2.5+ CFM)",
    fillBenchmark: "High-volume 275mm+ cavities at 42–48 PSI (EV) or 50–65 PSI (LT Load Range E)",
    dutyBadge: "High Overheat Risk on Pocket Pumps (Use High-CFM Clamp Unit)",
    dutyBadgeStyle: "bg-rose-50 text-rose-900 border-rose-300",
    dutyWarning:
      "Compression heat rises steeply above 42 PSI while large truck and heavy EV tires demand high air volume. Compact 15–25 LPM pumps frequently overheat PTFE seals or stall before completing two tires—choose a 1.6–2.5+ CFM 12V battery-clamp compressor (bypassing 10A–15A lighter fuses) or a multi-cell heavy-duty inflator.",
  },
};

const ENGINE_SPECS: Record<EngineClassKey, EngineRecommendation> = {
  gas4: {
    trueCrankingAmps: "225–375A True 3–5s Cranking",
    peakTierNote: "Typically sold in the 1,000A–1,500A Advertised Peak tier",
    packSpecNote: "Target ≥37–50 Wh internal lithium pack with 8–10 AWG copper clamp leads",
    winterTip:
      "Store at 50%–80% state of charge and bring indoors during 0°F (-18°C) cold snaps; cold-soaked trunk cells suffer high internal resistance and voltage sag even on small 4-cylinder gas starters.",
  },
  gas68: {
    trueCrankingAmps: "400–600A True 3–5s Cranking",
    peakTierNote: "Typically sold in the 2,000A–3,000A Advertised Peak tier",
    packSpecNote: "Target ≥55–74 Wh 4S high-discharge pack with 6–8 AWG dual-jaw copper braid",
    winterTip:
      "Thick cold engine oil in V6/V8 blocks doubles initial breakaway torque. Avoid leaving the pack at 0°F (-18°C) all winter—keep it at 50%–80% charge and carry it from a warm cabin when sub-zero weather hits.",
  },
  diesel: {
    trueCrankingAmps: "650–950A+ True 3–5s Cranking",
    peakTierNote: "Typically sold in the 3,000A–4,500A+ Heavy-Duty Peak tier",
    packSpecNote: "Target ≥80–100+ Wh pack explicitly rated for 6.0L+ diesel with 4–6 AWG copper jaws",
    winterTip:
      "15:1–20:1 compression plus 80–150A glow-plug pre-heating punishes cold lithium cells. Never rely on a 0°F (-18°C) trunk-soaked pack for winter diesel starts—store at 50%–80% SoC indoors so warm cells deliver maximum 3–5s current.",
  },
  ev: {
    trueCrankingAmps: "150–250A Sustained 12V Supply",
    peakTierNote: "Compact 1,000A–1,500A Peak tier with Manual Override Boost",
    packSpecNote: "Target ≥35–50 Wh pack featuring a safe low-voltage (<2V) manual boost button",
    winterTip:
      "EVs do not crank pistons, but sub-zero nights frequently trip weak 12V auxiliary batteries offline. Keep the lithium pack at 50%–80% SoC indoors in extreme cold and know how to access mechanical frunk 12V jump posts before latches lose power.",
  },
};

export function RoadsideInflatorAmpCalculator() {
  const [vehicleClass, setVehicleClass] = useState<VehicleClassKey>("suv");
  const [engineClass, setEngineClass] = useState<EngineClassKey>("gas68");

  const tireData = TIRE_SPECS[vehicleClass];
  const engineData = ENGINE_SPECS[engineClass];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          Roadside Inflator Airflow (LPM/CFM) &amp; Jump Starter Cranking Calculator
        </h2>
        <p className="text-xs text-slate-500">
          Matches tire cavity volume and target PSI to safe continuous compressor airflow, and pairs engine compression demand with sustained 3&ndash;5 second cranking current rather than millisecond peak claims.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="vehicleClass"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Vehicle &amp; Tire Class
          </label>
          <select
            id="vehicleClass"
            value={vehicleClass}
            onChange={(e) => setVehicleClass(e.target.value as VehicleClassKey)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none"
          >
            <option value="sedan">Compact Sedan 195-215mm ~32 PSI</option>
            <option value="suv">Crossover &amp; Mid-SUV 235-255mm ~35 PSI</option>
            <option value="truck">Full-Size Pickup &amp; EV 275mm+ ~42-65 PSI</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="engineClass"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Engine Type &amp; Displacement
          </label>
          <select
            id="engineClass"
            value={engineClass}
            onChange={(e) => setEngineClass(e.target.value as EngineClassKey)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none"
          >
            <option value="gas4">1.5L-2.5L 4-Cyl Gas</option>
            <option value="gas68">3.0L-5.7L V6-V8 Gas</option>
            <option value="diesel">3.0L-6.7L Turbo Diesel</option>
            <option value="ev">Battery EV - 12V Aux Battery</option>
          </select>
        </div>
      </div>

      <div id="roadsideResult" className="space-y-4 pt-1">
        <div className={`rounded-xl border p-4 space-y-1.5 ${tireData.dutyBadgeStyle}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider">
              4-Tire Continuous Duty-Cycle Assessment
            </span>
            <span className="inline-flex items-center rounded-lg bg-white/80 px-2.5 py-1 text-xs font-black border border-current/20">
              {tireData.dutyBadge}
            </span>
          </div>
          <p className="text-xs leading-relaxed opacity-95">{tireData.dutyWarning}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-wider text-teal-900">
              Minimum Inflator Airflow (LPM / CFM)
            </p>
            <p className="text-xl sm:text-2xl font-extrabold text-teal-950">
              {tireData.minAirflow}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed pt-0.5">
              {tireData.fillBenchmark}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              True 3&ndash;5s Cranking vs Peak Tier
            </p>
            <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {engineData.trueCrankingAmps}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed pt-0.5">
              {engineData.peakTierNote} &middot; {engineData.packSpecNote}
            </p>
          </div>
        </div>

        <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-1">
          <p className="text-xs font-extrabold uppercase tracking-wider text-teal-300">
            Winter Cold-Soak Storage Tip (0&deg;F / -18&deg;C Rule)
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">{engineData.winterTip}</p>
        </div>
      </div>
    </div>
  );
}
