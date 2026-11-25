"use client";

import React, { useState } from "react";

export function MattressFirmnessSelector() {
  const [weightBand, setWeightBand] = useState<"light" | "avg" | "heavy">("avg");
  const [position, setPosition] = useState<"side" | "back" | "stomach">("side");

  let firmness = "Medium (5.5–6.5 / 10)";
  let construction = "Pocketed coil hybrid with 2–3 inches of zoned comfort foam";
  if (position === "side" && weightBand === "light") {
    firmness = "Medium-Soft (4.5–5.5 / 10)";
    construction = "Plush comfort layer (14–18 ILD) to relieve shoulder and hip pressure points";
  } else if (position === "stomach" || weightBand === "heavy") {
    firmness = "Medium-Firm to Firm (6.5–8.0 / 10)";
    construction = "12.5–13.5 gauge pocketed steel coils + high-density transition foam (1.8+ PCF) to prevent lumbar sinkage";
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">Sleeper Position &amp; Body-Weight Firmness Estimator</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Body Weight Tier</label>
          <select
            value={weightBand}
            onChange={(e) => setWeightBand(e.target.value as "light" | "avg" | "heavy")}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white"
          >
            <option value="light">Under 130 lbs (59 kg)</option>
            <option value="avg">130 – 230 lbs (59 – 104 kg)</option>
            <option value="heavy">Over 230 lbs (104+ kg)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Primary Sleep Position</label>
          <select
            value={position}
            onChange={(e) => setPosition(e.target.value as "side" | "back" | "stomach")}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white"
          >
            <option value="side">Side Sleeper</option>
            <option value="back">Back / Combination Sleeper</option>
            <option value="stomach">Stomach Sleeper</option>
          </select>
        </div>
      </div>
      <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-1.5">
        <p className="text-sm font-extrabold text-teal-900">Target Feel: {firmness}</p>
        <p className="text-sm text-slate-700"><strong>Recommended Build:</strong> {construction}</p>
      </div>
    </div>
  );
}
