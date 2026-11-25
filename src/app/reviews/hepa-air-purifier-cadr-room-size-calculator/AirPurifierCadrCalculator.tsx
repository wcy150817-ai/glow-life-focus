"use client";

import React, { useState } from "react";

type AchGoalOption = {
  value: number;
  label: string;
  swapMonths: number;
  fiveYearSwaps: number;
};

const ACH_OPTIONS: AchGoalOption[] = [
  {
    value: 4.8,
    label: "Standard Allergy 4.8 ACH (AHAM Baseline)",
    swapMonths: 7,
    fiveYearSwaps: 8,
  },
  {
    value: 6.0,
    label: "Wildfire Smoke 6.0 ACH (Heavy Particulate)",
    swapMonths: 6,
    fiveYearSwaps: 9,
  },
  {
    value: 3.0,
    label: "Light Dust 3.0 ACH (Supplemental Airflow)",
    swapMonths: 8,
    fiveYearSwaps: 7,
  },
];

export function AirPurifierCadrCalculator() {
  const [roomLen, setRoomLen] = useState<number>(15);
  const [roomWid, setRoomWid] = useState<number>(12);
  const [ceilHeight, setCeilHeight] = useState<number>(8);
  const [achGoal, setAchGoal] = useState<number>(4.8);

  const safeLen = Math.min(30, Math.max(8, roomLen));
  const safeWid = Math.min(30, Math.max(8, roomWid));
  const roomArea = safeLen * safeWid;
  const roomVolume = roomArea * ceilHeight;
  const ceilingMultiplier = ceilHeight / 8;

  const requiredSmokeCadr = Math.ceil((roomVolume * achGoal) / 60);
  const ahamBaseline8Ft = Math.ceil((roomArea * 2) / 3);
  const ahamCeilingAdjusted = Math.ceil(ahamBaseline8Ft * ceilingMultiplier);
  const quietHeadroomCadr = Math.ceil(requiredSmokeCadr * 1.35);

  const selectedAchMeta =
    ACH_OPTIONS.find((opt) => opt.value === achGoal) ?? ACH_OPTIONS[0];

  // Illustrative hardware + 6-to-8-month HEPA/carbon replacement pack math over 60 months
  let tierLabel = "Compact Bedroom Tier";
  let illustrativeUnitCost = 100;
  let illustrativePackCost = 28;

  if (requiredSmokeCadr > 380) {
    tierLabel = "Dual-Unit or XL Room Tier";
    illustrativeUnitCost = 390;
    illustrativePackCost = 88;
  } else if (requiredSmokeCadr > 250) {
    tierLabel = "Large Living Space Tier";
    illustrativeUnitCost = 260;
    illustrativePackCost = 65;
  } else if (requiredSmokeCadr > 130) {
    tierLabel = "Mid-Size Room Tier";
    illustrativeUnitCost = 170;
    illustrativePackCost = 42;
  }

  const fiveYearRefillSpend =
     selectedAchMeta.fiveYearSwaps * illustrativePackCost;
  const fiveYearTotalTco = illustrativeUnitCost + fiveYearRefillSpend;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          Interactive Room-Size Smoke CADR, ACH &amp; 5-Year Filter TCO Calculator
        </h2>
        <p className="text-xs text-slate-500">
          Adjust room dimensions, ceiling height, and hourly air-turnover target to compute minimum ANSI/AHAM AC-1 Smoke CADR in CFM and illustrative 5-year filter replacement costs.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="roomLen"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Room Length (8–30 ft): <strong>{safeLen} ft</strong>
          </label>
          <input
            id="roomLen"
            type="range"
            min={8}
            max={30}
            value={safeLen}
            onChange={(e) => setRoomLen(Number(e.target.value))}
            className="w-full accent-teal-600"
          />
        </div>

        <div>
          <label
            htmlFor="roomWid"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Room Width (8–30 ft): <strong>{safeWid} ft</strong>
          </label>
          <input
            id="roomWid"
            type="range"
            min={8}
            max={30}
            value={safeWid}
            onChange={(e) => setRoomWid(Number(e.target.value))}
            className="w-full accent-teal-600"
          />
        </div>

        <div>
          <label
            htmlFor="ceilHeight"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Ceiling Height (ft)
          </label>
          <select
            id="ceilHeight"
            value={ceilHeight}
            onChange={(e) => setCeilHeight(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value={8}>8 ft (Standard Residential — 1.00x)</option>
            <option value={9}>9 ft (Modern Construction — 1.13x)</option>
            <option value={10}>10 ft (High Ceiling — 1.25x)</option>
            <option value={12}>12 ft (Vaulted / Loft — 1.50x)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="achGoal"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Air Quality Turnover Goal (ACH)
          </label>
          <select
            id="achGoal"
            value={achGoal}
            onChange={(e) => setAchGoal(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            {ACH_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        id="cadrResult"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm pt-1"
      >
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Room Area &amp; Volume
          </p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">
            {roomArea.toLocaleString()} sq ft
          </p>
          <p className="text-xs text-slate-600 mt-1">
            {roomVolume.toLocaleString()} cu ft ({ceilHeight}-ft ceiling)
          </p>
        </div>

        <div className="bg-teal-50/80 border border-teal-200 rounded-xl p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-teal-800">
            Min Required Smoke CADR
          </p>
          <p className="text-2xl font-extrabold text-teal-950 mt-1">
            {requiredSmokeCadr} CFM
          </p>
          <p className="text-xs text-teal-900/80 mt-1">
            At {achGoal.toFixed(1)} ACH (~{quietHeadroomCadr} CFM for quiet Med speed)
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            AHAM 2/3 Baseline CADR
          </p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">
            {ahamBaseline8Ft} CFM
          </p>
          <p className="text-xs text-slate-600 mt-1">
            8-ft floor ({ahamCeilingAdjusted} CFM scaled to {ceilHeight} ft)
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Illustrative 5-Yr Filter TCO
          </p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">
            ${fiveYearTotalTco.toLocaleString()}
          </p>
          <p className="text-xs text-slate-600 mt-1">
            {tierLabel}: ${illustrativeUnitCost} unit + {selectedAchMeta.fiveYearSwaps} swaps (~{selectedAchMeta.swapMonths}-mo cycle)
          </p>
        </div>
      </div>
    </div>
  );
}
