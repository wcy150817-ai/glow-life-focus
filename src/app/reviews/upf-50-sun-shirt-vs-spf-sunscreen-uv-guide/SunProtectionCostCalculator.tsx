"use client";

import React, { useState } from "react";

export function SunProtectionCostCalculator() {
  const [sunDays, setSunDays] = useState<number>(60);
  const [sunHours, setSunHours] = useState<number>(4);
  const [uvStrategy, setUvStrategy] = useState<"lotion-only" | "upf-hybrid">("upf-hybrid");

  // Under the FDA 2-hour dry reapplication rule: initial pre-exposure coat + reapplication every 2 hours
  const coatsPerDay = Math.max(1, Math.round(sunHours / 2));
  const annualCoats = sunDays * coatsPerDay;

  // FDA 2.0 mg/cm2 dosing: ~1.0 fl oz full exposed body vs ~0.2 fl oz face, neck, ears & hands
  const lotionOnlyAnnualOz = annualCoats * 1.0;
  const hybridAnnualOz = annualCoats * 0.2;

  const selectedAnnualOz = uvStrategy === "lotion-only" ? lotionOnlyAnnualOz : hybridAnnualOz;
  const annualBottles = Math.ceil(selectedAnnualOz / 5);
  const threeYearBottles = Math.ceil((selectedAnnualOz * 3) / 5);

  // Illustrative pricing: $14 per 5 fl oz broad-spectrum SPF 50 bottle; $56 for 2 rotational UPF 50+ shirts
  const lotionBottlePrice = 14;
  const twoUpfShirtsCost = 56;

  const lotionOnlyThreeYearSpend = Math.ceil((lotionOnlyAnnualOz * 3) / 5) * lotionBottlePrice;
  const hybridThreeYearSpend =
    twoUpfShirtsCost + Math.ceil((hybridAnnualOz * 3) / 5) * lotionBottlePrice;

  const selectedThreeYearSpend =
    uvStrategy === "lotion-only" ? lotionOnlyThreeYearSpend : hybridThreeYearSpend;
  const threeYearDelta = lotionOnlyThreeYearSpend - hybridThreeYearSpend;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          FDA 2.0 mg/cm&sup2; Sunscreen Dose &amp; 3-Year UPF Cost Calculator
        </h2>
        <p className="text-xs text-slate-500">
          Models compliant 2-hour dry reapplication intervals (illustrative example assuming $14 per 5 fl oz SPF 50 bottle and $56 for two rotational UPF 50+ long-sleeve shirts).
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="sunDays" className="block text-xs font-semibold text-slate-600 mb-1.5">
            Outdoor Sun Days / Year: <strong>{sunDays} days</strong>
          </label>
          <input
            id="sunDays"
            type="range"
            min={10}
            max={180}
            step={5}
            value={sunDays}
            onChange={(e) => setSunDays(Number(e.target.value))}
            className="w-full accent-teal-600 mt-2"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1">
            <span>10 days</span>
            <span>95 days</span>
            <span>180 days</span>
          </div>
        </div>

        <div>
          <label htmlFor="sunHours" className="block text-xs font-semibold text-slate-600 mb-1.5">
            Hours Outdoors per Session
          </label>
          <select
            id="sunHours"
            value={sunHours}
            onChange={(e) => setSunHours(Number(e.target.value))}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white text-slate-800"
          >
            <option value={2}>2 Hours (1 pre-sun application)</option>
            <option value={4}>4 Hours (2 coats: 0h + 2h reapply)</option>
            <option value={6}>6 Hours (3 coats: 0h + 2h + 4h)</option>
          </select>
        </div>

        <div>
          <label htmlFor="uvStrategy" className="block text-xs font-semibold text-slate-600 mb-1.5">
            Torso &amp; Arm Strategy
          </label>
          <select
            id="uvStrategy"
            value={uvStrategy}
            onChange={(e) => setUvStrategy(e.target.value as "lotion-only" | "upf-hybrid")}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white text-slate-800"
          >
            <option value="upf-hybrid">
              UPF 50+ Long-Sleeve Shirt + Face/Hands Lotion
            </option>
            <option value="lotion-only">
              Lotion Only on Arms + Torso + Face
            </option>
          </select>
        </div>
      </div>

      <div id="upfResult" className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="font-bold text-slate-900">Required Sunscreen / Year</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {selectedAnnualOz.toFixed(1)} fl oz
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {annualCoats} annual coats at{" "}
              {uvStrategy === "lotion-only"
                ? "1.0 fl oz full-body dose"
                : "0.2 fl oz face/neck/hands dose"}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="font-bold text-slate-900">Bottles Used (5 fl oz Size)</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {annualBottles} / yr{" "}
              <span className="text-sm font-bold text-slate-500">
                ({threeYearBottles} in 3 yrs)
              </span>
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Heavy sweat or 80-min swim intervals increase bottle count further
            </p>
          </div>

          <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4">
            <p className="font-bold text-teal-950">3-Year Cumulative Spend</p>
            <p className="text-2xl font-extrabold text-teal-900 mt-1">
              ${selectedThreeYearSpend.toLocaleString()}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {uvStrategy === "upf-hybrid"
                ? threeYearDelta > 0
                  ? `Includes $56 for 2 UPF shirts (saves $${threeYearDelta.toLocaleString()} vs lotion-only)`
                  : "Includes $56 for 2 UPF shirts + face/hands SPF refills"
                : `Compare vs $${hybridThreeYearSpend.toLocaleString()} with 2 UPF 50+ shirts + face lotion`}
            </p>
          </div>
        </div>

        <div
          className={`rounded-xl p-4 text-xs sm:text-sm leading-relaxed border ${
            uvStrategy === "lotion-only"
              ? "bg-amber-50/80 border-amber-200 text-amber-950"
              : "bg-emerald-50/70 border-emerald-200 text-emerald-950"
          }`}
        >
          {uvStrategy === "lotion-only" ? (
            <p>
              <strong>Real-World Under-Application Risk Warning (High):</strong> Published dermatology field studies show outdoor users typically spread only 25% to 50% (0.5&ndash;1.0 mg/cm&sup2;) of the FDA 2.0 mg/cm&sup2; laboratory thickness across broad shoulder, back, and forearm areas while delaying 2-hour reapplications. At half thickness plus sweat dilution, an SPF 50 lotion suffers a steep non-linear drop in actual UVB and UVA protection.
            </p>
          ) : (
            <p>
              <strong>Real-World Under-Application Risk Assessment (Low on Covered Zones):</strong> AATCC 183 UPF 50+ fabric physically limits UVA and UVB transmission to &le;2% (&ge;98% blocked) across shoulders, torso, and arms without sweat-off or 2-hour reapplication drift. Remaining dosing discipline concentrates on just ~0.2 fl oz per coat across uncovered face, ears, neck, and hands.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
