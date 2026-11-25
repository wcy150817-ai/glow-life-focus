"use client";

import React, { useState } from "react";

export function SunglassesLensSelector() {
  const [activity, setActivity] = useState<"water" | "driving" | "aviation" | "trail">("driving");

  const map = {
    water: {
      title: "Polarized Category 3 Lens (10%–15% VLT, Grey or Blue-Mirror Base)",
      note: "Blocks horizontal glare reflected off open water and wet boat decks while preserving true neutral color perception.",
    },
    driving: {
      title: "Polarized Copper / Green-Grey Lens (12%–18% VLT + Backside AR Coating)",
      note: "Cuts asphalt highway glare and windshield dashboard reflections; verify head-up display (HUD) compatibility on newer vehicles.",
    },
    aviation: {
      title: "Non-Polarized Crystal Glass or Nylon Lens (15% VLT Neutral Green/Grey)",
      note: "Essential for cockpit LCD avionics, ski ice-patch visibility, and viewing polarized digital instrument panels without blackout angles.",
    },
    trail: {
      title: "Impact-Resistant Polycarbonate or Nylon Contrast Tint (18%–28% VLT Amber/Rose)",
      note: "Boosts shadow contrast across tree roots and variable cloud cover while providing shatter resistance against trail debris.",
    },
  }[activity];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
      <h2 className="text-lg font-bold text-slate-900">
        Interactive Activity &amp; VLT% Sunglasses Lens Selector
      </h2>
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1">
          Primary Outdoor Environment
        </label>
        <select
          value={activity}
          onChange={(e) => setActivity(e.target.value as "water" | "driving" | "aviation" | "trail")}
          className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white"
        >
          <option value="driving">Highway Driving &amp; Everyday Commuting</option>
          <option value="water">Boating, Fishing, Beach &amp; Open Water</option>
          <option value="aviation">Aviation, Skiing / Snow Ice &amp; Heavy LCD Use</option>
          <option value="trail">Trail Running, Golf &amp; Mixed Forest Light</option>
        </select>
      </div>
      <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 space-y-1.5">
        <p className="text-sm font-extrabold text-amber-950">{map.title}</p>
        <p className="text-sm text-slate-700 leading-relaxed">{map.note}</p>
      </div>
    </div>
  );
}
