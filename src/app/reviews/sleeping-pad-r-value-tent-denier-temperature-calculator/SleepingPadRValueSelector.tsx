"use client";

import React, { useState } from "react";

type GroundTempTier = "summer" | "threeSeason" | "shoulder" | "winter";
type SleeperProfile = "warm" | "average" | "cold";
type TerrainProfile = "groomed" | "alpine";

export function SleepingPadRValueSelector() {
  const [groundTemp, setGroundTemp] = useState<GroundTempTier>("shoulder");
  const [campSleeper, setCampSleeper] = useState<SleeperProfile>("cold");
  const [campTerrain, setCampTerrain] = useState<TerrainProfile>("alpine");

  const baseRByTemp: Record<GroundTempTier, number> = {
    summer: 1.6,
    threeSeason: 3.0,
    shoulder: 4.2,
    winter: 5.5,
  };

  const sleeperDelta: Record<SleeperProfile, number> = {
    warm: -0.2,
    average: 0.0,
    cold: 1.0,
  };

  const rawTargetR = baseRByTemp[groundTemp] + sleeperDelta[campSleeper];
  const targetR = Math.round(rawTargetR * 10) / 10;

  let stackingOption = "";
  if (targetR < 2.2) {
    stackingOption =
      campTerrain === "alpine"
        ? `Single R-${targetR.toFixed(1)} Closed-Cell Foam (CCF) or R-1.5 Air Pad + 1/8" R-0.5 EVA Puncture Mat`
        : `Single R-${targetR.toFixed(1)} Summer Pad (uninsulated air pad or R-2.0 accordion CCF; no stack needed)`;
  } else if (targetR < 4.0) {
    const airR = Math.max(1.2, Math.round((targetR - 2.0) * 10) / 10);
    stackingOption = `Single R-${targetR.toFixed(1)} Insulated Air Pad, or R-2.0 CCF + R-${airR.toFixed(1)} Air Pad = R-${(2.0 + airR).toFixed(1)} additive`;
  } else {
    const inflatableR = Math.round((targetR - 2.0) * 10) / 10;
    stackingOption = `R-2.0 CCF + R-${inflatableR.toFixed(1)} Inflatable = R-${targetR.toFixed(1)} additive`;
  }

  const denierSpec =
    campTerrain === "alpine"
      ? groundTemp === "winter"
        ? "20D Double-Silicone Ripstop Fly / 40D–70D Floor"
        : "20D Silnylon or Silpoly Fly / 40D Ripstop Floor"
      : groundTemp === "winter"
        ? "20D Ripstop Silnylon Fly / 30D–40D Floor"
        : "15D Silnylon Fly / 20D Floor (plus light footprint)";

  const floorHhSpec =
    campTerrain === "alpine"
      ? groundTemp === "winter" || groundTemp === "shoulder"
        ? "3,000+ mm Floor HH (1,500–2,000 mm Fly)"
        : "2,500–3,000 mm Floor HH (1,500 mm Fly)"
      : groundTemp === "winter"
        ? "2,000–3,000 mm Floor HH (1,500 mm Fly)"
        : "1,500–2,000 mm Floor HH (1,200–1,500 mm Fly)";

  const placementNote =
    groundTemp === "winter"
      ? "Snow-camp tip: place the R-2.0 closed-cell foam pad on top of the inflatable air chamber to block internal air convection right beneath your torso, or underneath on sharp icy crust."
      : campTerrain === "alpine"
        ? "Granite & talus tip: place the R-2.0 closed-cell foam pad underneath your inflatable pad to guard the TPU weld seams against quartz grit and pine needles while summing thermal resistance."
        : "3-season efficiency tip: pair a factory seam-taped Sil/PU rainfly with a polycro or 20D groundsheet to preserve floor hydrostatic head against kneeling pressure.";

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          Interactive ASTM F3340 Sleeping Pad R-Value &amp; Tent Denier Calculator
        </h2>
        <p className="text-xs text-slate-500">
          Select overnight ground temperature, sleeper metabolic profile, and campsite exposure to compute additive pad R-values and waterproof fabric benchmarks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="groundTemp" className="block text-xs font-semibold text-slate-600 mb-1">
            Lowest Expected Overnight Ground Temp (&deg;F)
          </label>
          <select
            id="groundTemp"
            value={groundTemp}
            onChange={(e) => setGroundTemp(e.target.value as GroundTempTier)}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white text-slate-900"
          >
            <option value="summer">Summer &gt;50&deg;F (&gt;10&deg;C)</option>
            <option value="threeSeason">3-Season 32&ndash;49&deg;F (0&ndash;9&deg;C)</option>
            <option value="shoulder">Shoulder Frost 20&ndash;31&deg;F (-7 to -1&deg;C)</option>
            <option value="winter">Winter Snow &lt;20&deg;F (&lt;-7&deg;C)</option>
          </select>
        </div>

        <div>
          <label htmlFor="campSleeper" className="block text-xs font-semibold text-slate-600 mb-1">
            Sleeper Metabolism
          </label>
          <select
            id="campSleeper"
            value={campSleeper}
            onChange={(e) => setCampSleeper(e.target.value as SleeperProfile)}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white text-slate-900"
          >
            <option value="warm">Warm Sleeper</option>
            <option value="average">Average Sleeper</option>
            <option value="cold">Cold Sleeper - Add +1.0 R Buffer</option>
          </select>
        </div>

        <div>
          <label htmlFor="campTerrain" className="block text-xs font-semibold text-slate-600 mb-1">
            Terrain / Rain Exposure
          </label>
          <select
            id="campTerrain"
            value={campTerrain}
            onChange={(e) => setCampTerrain(e.target.value as TerrainProfile)}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white text-slate-900"
          >
            <option value="groomed">Groomed Campsites &amp; Light Rain</option>
            <option value="alpine">Rocky Alpine &amp; Sustained Storms</option>
          </select>
        </div>
      </div>

      <div id="rvalResult" className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-sm">
          <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-amber-900">
              Minimum Target ASTM F3340 R-Value
            </p>
            <p className="text-2xl font-extrabold text-amber-950 mt-1">
              R-{targetR.toFixed(1)}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Standardized hot/cold plate thermal resistance
            </p>
          </div>

          <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-teal-900">
              Pad Stacking Option
            </p>
            <p className="text-sm font-extrabold text-teal-950 mt-1 leading-snug">
              {stackingOption}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Series thermal resistances sum linearly
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
              Recommended Tent Fly / Floor Denier
            </p>
            <p className="text-sm font-extrabold text-slate-900 mt-1 leading-snug">
              {denierSpec}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Yarn mass per 9,000 meters of fiber
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
              Minimum Floor Hydrostatic Head
            </p>
            <p className="text-sm font-extrabold text-slate-900 mt-1 leading-snug">
              {floorHhSpec}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Resists kneeling &amp; hip point pressure
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-700 leading-relaxed">
          <strong>Field Configuration Note:</strong> {placementNote}
        </div>
      </div>
    </div>
  );
}
