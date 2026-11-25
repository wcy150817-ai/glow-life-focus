"use client";

import React, { useState } from "react";

export function WaterFilterCostCalculator() {
  const [dailyGallons, setDailyGallons] = useState<number>(3);
  const fiveYearGallons = Math.max(1, dailyGallons) * 365 * 5;

  // Illustrative consumable replacement math by rated filter life
  const pitcherFilters = Math.ceil(fiveYearGallons / 40);
  const pitcherCost = 35 + pitcherFilters * 8;

  const underSinkSets = Math.ceil(fiveYearGallons / 800);
  const underSinkCost = 140 + underSinkSets * 65;

  const roAnnualPacks = 5;
  const roCost = 280 + roAnnualPacks * 85;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">5-Year Filter Cartridge &amp; Per-Gallon TCO Calculator</h2>
      <div>
        <label htmlFor="dailyGal" className="block text-xs font-semibold text-slate-600 mb-1">
          Household Drinking &amp; Cooking Water (Gallons / Day): <strong>{dailyGallons} gal</strong>
        </label>
        <input
          id="dailyGal"
          type="range"
          min={1}
          max={10}
          value={dailyGallons}
          onChange={(e) => setDailyGallons(Number(e.target.value))}
          className="w-full accent-teal-600"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="font-bold text-slate-900">40-Gal Pitcher</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">${pitcherCost.toLocaleString()}</p>
          <p className="text-xs text-slate-500 mt-1">{pitcherFilters} refills over 5 yrs (illustrative $8/cartridge)</p>
        </div>
        <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4">
          <p className="font-bold text-teal-900">Under-Sink Carbon (800-Gal)</p>
          <p className="text-2xl font-extrabold text-teal-900 mt-1">${underSinkCost.toLocaleString()}</p>
          <p className="text-xs text-slate-600 mt-1">{underSinkSets} cartridge sets over 5 yrs</p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="font-bold text-slate-900">Under-Sink RO System</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">${roCost.toLocaleString()}</p>
          <p className="text-xs text-slate-500 mt-1">5 annual pre/post-filter packs + initial unit</p>
        </div>
      </div>
    </div>
  );
}
