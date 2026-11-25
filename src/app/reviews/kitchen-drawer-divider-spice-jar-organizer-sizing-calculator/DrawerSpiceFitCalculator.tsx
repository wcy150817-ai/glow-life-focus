"use client";

import React, { useState } from "react";

export function DrawerSpiceFitCalculator() {
  const [drawerWidth, setDrawerWidth] = useState<number>(18);
  const [drawerDepth, setDrawerDepth] = useState<number>(21);
  const [drawerHeight, setDrawerHeight] = useState<string>("3.25");

  const safeWidth = Math.min(33, Math.max(9, drawerWidth));
  const safeDepth = drawerDepth;
  const numericHeight = parseFloat(drawerHeight);

  // Standard 4 oz round or French square jar width ~1.65-2.15 in (~1.85 in slot pitch)
  const jarColumns = Math.floor(safeWidth / 1.85);
  // Angled stepped tiers (~15-20 deg slant) consume ~4.4 in front-to-back per row
  const angledRows = Math.floor(safeDepth / 4.4);
  const angledCapacity = jarColumns * angledRows;
  const usedWidthInches = jarColumns * 1.85;
  const leftoverWidthInches = Math.max(0, safeWidth - usedWidthInches);
  const spareDepthStandard4Tier = Math.max(0, safeDepth - 17.5);

  // Upright grid capacity (only physically usable when vertical clearance >= 4.25 in)
  const uprightRows = Math.floor(safeDepth / 1.85);
  const uprightCapacity = jarColumns * uprightRows;

  // Vertical clearance verdict: 4 oz jars stand 3.75-4.33 in tall; slanted trays sit 2.2-2.6 in high
  const uprightAllowed = numericHeight >= 4.25;
  const clearanceVerdict = uprightAllowed
    ? "Upright Standing Allowed"
    : "Slanted Low-Profile Tray Required";

  let clearanceNote = "";
  if (numericHeight <= 2.5) {
    clearanceNote =
      "Ultra-shallow 2.5 in clearance: upright 4 oz jars (3.75-4.33 in) jam hard. Use a thin-floor cast acrylic low-angle liner (~2.2 in stacked height) with 1.75 in round jars and verify crossbar gap.";
  } else if (numericHeight <= 3.25) {
    clearanceNote =
      "Standard 3.25 in cutlery drawer: upright 4 oz jars hit the upper cabinet crossbar. A 15-20 deg slanted bamboo or acrylic insert (~2.2-2.6 in total height) clears cleanly with ~0.65-1.05 in overhead room.";
  } else if (numericHeight < 4.25) {
    clearanceNote =
      "Borderline 4.0 in opening: tall 4.13-4.33 in French square and bamboo-lid 4 oz jars will scrape the upper frame rail. Choose a 15-20 deg slanted tray (~2.4 in height) for guaranteed zero-jam glide.";
  } else {
    clearanceNote = `Generous 5.5 in clearance accommodates both slanted face-up tiers (${angledCapacity} jars) and upright top-labeled 4 oz jars (up to ${uprightCapacity} jars across ${jarColumns} x ${uprightRows} grid lanes).`;
  }

  // Spring-loaded divider length tier evaluation (front-to-back vs lateral side-to-side)
  const frontToBackTier =
    safeDepth >= 17.5 ? "Standard 17-22 in" : "Short Vanity 11-17 in";

  let lateralNote = "";
  if (safeWidth >= 11 && safeWidth <= 17) {
    lateralNote = `Cross-width span (${safeWidth.toFixed(1)} in) fits Short Vanity 11-17 in dividers if partitioning side-to-side.`;
  } else if (safeWidth > 17 && safeWidth <= 22) {
    lateralNote = `Both ${safeDepth} in depth and ${safeWidth.toFixed(1)} in width accept Standard 17-22 in spring-loaded dividers.`;
  } else if (safeWidth < 11) {
    lateralNote = `At ${safeWidth.toFixed(1)} in wide, drawer is narrower than Short Vanity 11-17 in lateral bars—run Standard 17-22 in dividers front-to-back only.`;
  } else {
    lateralNote = `Width (${safeWidth.toFixed(1)} in) exceeds 22 in single-bar span—install Standard 17-22 in dividers front-to-back to split spice columns from utensils or foil dispensers.`;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          Interactive 4-oz Spice Jar Capacity &amp; Spring Divider Fitment Calculator
        </h2>
        <p className="text-xs text-slate-500">
          Enter inside-to-inside drawer box measurements (and height to the lowest upper cabinet crossbar) to model 4-oz jar capacity at ~1.85 in column pitch.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="drawerWidth"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Measured Interior Width (9–33 in):{" "}
            <strong>{safeWidth.toFixed(1)} in</strong>
          </label>
          <input
            id="drawerWidth"
            type="range"
            min={9}
            max={33}
            step={0.5}
            value={safeWidth}
            onChange={(e) => setDrawerWidth(Number(e.target.value))}
            className="w-full accent-teal-600 mt-2"
          />
          <p className="text-[11px] text-slate-500 mt-1">
            Leftover side margin: {leftoverWidthInches.toFixed(2)} in
          </p>
        </div>

        <div>
          <label
            htmlFor="drawerDepth"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Interior Depth Front-to-Back (in)
          </label>
          <select
            id="drawerDepth"
            value={safeDepth}
            onChange={(e) => setDrawerDepth(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value={18}>18 in (Compact / Older Framed Box)</option>
            <option value={20}>20 in (Mid-Depth Undermount Box)</option>
            <option value={21}>21 in (Standard 24-in US Base Cabinet)</option>
            <option value={22}>22 in (Full-Depth Frameless Euro Box)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="drawerHeight"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Vertical Clearance Height (in)
          </label>
          <select
            id="drawerHeight"
            value={drawerHeight}
            onChange={(e) => setDrawerHeight(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value="2.5">2.5 in (Ultra-Shallow Slim Drawer)</option>
            <option value="3.25">3.25 in (Standard US Cutlery Top Drawer)</option>
            <option value="4.0">4.0 in (Deep Top / Framed Crossbar Limit)</option>
            <option value="5.5">5.5 in (Mid-Bank / Deep Spice Drawer)</option>
          </select>
        </div>
      </div>

      <div id="drawerResult" className="space-y-4 pt-1">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-teal-50/80 border border-teal-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-teal-800">
              Estimated 4-oz Spice Jar Capacity
            </p>
            <p className="text-2xl font-extrabold text-teal-950 mt-1">
              {angledCapacity} Jars
            </p>
            <p className="text-xs text-teal-900/90 mt-1">
              <strong>
                {jarColumns} cols &times; {angledRows} rows
              </strong>{" "}
              laid angled (~1.85 in jar width; uses {usedWidthInches.toFixed(1)} in width)
            </p>
          </div>

          <div
            className={
              uprightAllowed
                ? "bg-emerald-50/80 border border-emerald-200 rounded-xl p-4"
                : "bg-amber-50/80 border border-amber-200 rounded-xl p-4"
            }
          >
            <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
              Clearance Fit Verdict
            </p>
            <p className="text-base sm:text-lg font-extrabold text-slate-900 mt-1 leading-snug">
              {clearanceVerdict}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {uprightAllowed
                ? `5.5 in clears 3.75–4.33 in upright jars (up to ${uprightCapacity} top-labeled)`
                : `${numericHeight} in blocks 3.75–4.33 in upright jars; use 2.2–2.6 in slanted tiers`}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Spring-Loaded Divider Tier
            </p>
            <p className="text-base sm:text-lg font-extrabold text-slate-900 mt-1 leading-snug">
              {frontToBackTier}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {safeWidth >= 11 && safeWidth <= 17
                ? `Depth (${safeDepth} in): Standard 17-22 in · Cross-width (${safeWidth.toFixed(1)} in): Short Vanity 11-17 in`
                : `Front-to-back ${safeDepth} in span (${(22 - safeDepth).toFixed(1)} in spring compression reserve)`}
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm text-slate-700 space-y-1.5 leading-relaxed">
          <p>
            <strong className="text-slate-900">Vertical Clearance Analysis:</strong>{" "}
            {clearanceNote}
          </p>
          <p className="text-xs text-teal-800 font-medium">
            <strong>Divider &amp; Pocket Zoning:</strong> {lateralNote}{" "}
            {angledRows === 4 && spareDepthStandard4Tier > 0.5
              ? `A standard 17.5 in 4-tier rack leaves ~${spareDepthStandard4Tier.toFixed(1)} in of front/rear pocket depth for measuring spoons or a spice funnel.`
              : "At this depth, stepped spice tiers fill nearly the full front-to-back floor."}
          </p>
        </div>
      </div>
    </div>
  );
}
