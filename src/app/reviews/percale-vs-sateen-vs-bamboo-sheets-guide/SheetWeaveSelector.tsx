"use client";

import React, { useState } from "react";

export function SheetWeaveSelector() {
  const [sleeperTemp, setSleeperTemp] = useState<"hot" | "neutral" | "cold">("hot");
  const [handFeel, setHandFeel] = useState<"crisp" | "silky">("crisp");

  let recommendation = "Single-Ply Long-Staple Cotton Percale (250–350 TC, ~110–130 GSM)";
  let detail =
    "1-over-1-under plain grid weave maximizes airflow and stands lightly off the skin—ideal for night sweats and warm bedrooms.";
  if (sleeperTemp === "hot" && handFeel === "silky") {
    recommendation = "100% Bamboo Viscose / Lyocell Twill (280–320 TC, ~125–140 GSM)";
    detail =
      "Delivers fluid, silky drape with high moisture-wicking regain without trapping heat like dense 500+ TC cotton sateen.";
  } else if (sleeperTemp !== "hot" && handFeel === "silky") {
    recommendation = "Long-Staple Cotton Sateen (300–450 TC, ~135–160 GSM)";
    detail =
      "3-or-4-over-1-under float weave creates a smooth, lustrous surface and closer body drape for cooler bedrooms.";
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
      <h2 className="text-lg font-bold text-slate-900">
        Interactive Bedroom Temperature &amp; Sheet Weave Selector
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Nighttime Body Temperature
          </label>
          <select
            value={sleeperTemp}
            onChange={(e) => setSleeperTemp(e.target.value as "hot" | "neutral" | "cold")}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white"
          >
            <option value="hot">Hot Sleeper / Night Sweats (Room &gt;69&deg;F)</option>
            <option value="neutral">Year-Round Neutral Sleeper</option>
            <option value="cold">Cool / Chilly Sleeper (Room &lt;66&deg;F)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Preferred Fabric Hand-Feel
          </label>
          <select
            value={handFeel}
            onChange={(e) => setHandFeel(e.target.value as "crisp" | "silky")}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white"
          >
            <option value="crisp">Crisp, Matte &ldquo;Hotel Button-Down&rdquo; Feel</option>
            <option value="silky">Silky, Smooth, Low-Wrinkle Drape</option>
          </select>
        </div>
      </div>
      <div className="bg-sky-50/70 border border-sky-200 rounded-xl p-4 space-y-1.5">
        <p className="text-sm font-extrabold text-sky-950">Recommended Spec: {recommendation}</p>
        <p className="text-sm text-slate-700 leading-relaxed">{detail}</p>
      </div>
    </div>
  );
}
