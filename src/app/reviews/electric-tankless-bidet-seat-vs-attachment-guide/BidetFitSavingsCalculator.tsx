"use client";

import React, { useState } from "react";

type BowlShape = "elongated" | "round" | "french-curve";
type GfciStatus = "yes" | "no";

export function BidetFitSavingsCalculator() {
  const [bowlShape, setBowlShape] = useState<BowlShape>("elongated");
  const [gfciReady, setGfciReady] = useState<GfciStatus>("yes");
  const [householdSize, setHouseholdSize] = useState<number>(3);

  const members = Math.min(6, Math.max(1, householdSize));

  // Illustrative 5-year household tissue consumption: ~85 double rolls/person/year at $0.95/roll
  const fiveYearBaselineRolls = members * 85 * 5;
  const rollsSaved = Math.round(fiveYearBaselineRolls * 0.75);
  const grossPaperSavingsUsd = Math.round(rollsSaved * 0.95);

  let compatibleHardware = "";
  let heaterArchitecture = "";
  let fitmentNote = "";
  let hardwareCostUsd = 0;
  let fiveYearElectricUsd = 0;

  if (bowlShape === "french-curve") {
    if (gfciReady === "yes") {
      compatibleHardware = "Integrated One-Piece Smart Bidet Toilet (Full Fixture Swap)";
      heaterArchitecture = "Built-In Instant Ceramic Tankless Core (120V GFCI)";
      fitmentNote =
        "Curved tank-to-deck sweeps block flat 5.5-in seat catch plates; factory-integrated smart toilets avoid bracket interference.";
      hardwareCostUsd = 680;
      fiveYearElectricUsd = Math.round((12 + members * 26) * 5 * 0.16);
    } else {
      compatibleHardware = "Flat-Deck Toilet Swap + Non-Electric Bidet Seat (or Add GFCI)";
      heaterArchitecture = "Zero-Power Ambient Line (or Dedicated GFCI + Ceramic Tankless)";
      fitmentNote =
        "Sculpted French-curve shrouds prevent flat attachment brackets from clamping; choose a flat-deck porcelain bowl or wire a 120V GFCI circuit.";
      hardwareCostUsd = 295;
      fiveYearElectricUsd = 0;
    }
  } else if (bowlShape === "elongated") {
    if (gfciReady === "yes") {
      compatibleHardware = "Elongated Electric Bidet Seat (~18.5 in / 47 cm, 5.5-in Bolt Spread)";
      heaterArchitecture = "Instant Ceramic Tankless Heater (800W–1,400W On-Demand)";
      fitmentNote =
        "Matches standard 18.5-in bolt-to-rim elongated bowls with \u22651.5 in flat tank clearance and a 7/8-in fill-valve tee.";
      hardwareCostUsd = 320;
      fiveYearElectricUsd = Math.round((12 + members * 25) * 5 * 0.16);
    } else {
      compatibleHardware = "Slim Non-Electric Attachment or Elongated Mechanical Bidet Seat (~18.5 in)";
      heaterArchitecture = "Ambient Cold Supply Line (or Under-Sink Hot T-Valve)";
      fitmentNote =
        "Operates strictly on 20–80 psi household water pressure with zero electrical cord; add front seat bumpers if installing an under-seat plate.";
      hardwareCostUsd = 55;
      fiveYearElectricUsd = 0;
    }
  } else {
    if (gfciReady === "yes") {
      compatibleHardware = "Round-Front Electric Bidet Seat (~16.5 in / 42 cm, Compact Rear Housing)";
      heaterArchitecture = "Slim Instant Ceramic Tankless (Preserves Usable Seating Depth)";
      fitmentNote =
        "Eliminating the rear water storage tank saves ~1.5–2.0 in of back hump, preventing forward posture crowding on compact 16.5-in round bowls.";
      hardwareCostUsd = 310;
      fiveYearElectricUsd = Math.round((12 + members * 25) * 5 * 0.16);
    } else {
      compatibleHardware = "Slim Non-Electric Attachment or Round Mechanical Bidet Seat (~16.5 in)";
      heaterArchitecture = "Zero-Power Ambient Cold Line (7/8-in Fill-Valve T-Adapter)";
      fitmentNote =
        "Fits 16.5-in round bowls with 5.5-in bolt centers and zero outlet requirement; verify \u22651.5 in flat porcelain behind bolt holes.";
      hardwareCostUsd = 50;
      fiveYearElectricUsd = 0;
    }
  }

  const totalSystemOutlayUsd = hardwareCostUsd + fiveYearElectricUsd;
  const netFiveYearDeltaUsd = grossPaperSavingsUsd - totalSystemOutlayUsd;
  const isNetPositive = netFiveYearDeltaUsd >= 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          Interactive Bowl Fitment &amp; 5-Year Bidet TCO Calculator
        </h2>
        <p className="text-xs text-slate-500">
          Select your measured bolt-to-rim geometry, bathroom 120V GFCI availability, and household size to model compatible hardware and illustrative 5-year savings.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="bowlShape" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Bolt-to-Rim Bowl Length
          </label>
          <select
            id="bowlShape"
            value={bowlShape}
            onChange={(e) => setBowlShape(e.target.value as BowlShape)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none"
          >
            <option value="elongated">Elongated (~18.5 in / 47 cm)</option>
            <option value="round">Round (~16.5 in / 42 cm)</option>
            <option value="french-curve">French Curve One-Piece</option>
          </select>
        </div>

        <div>
          <label htmlFor="gfciReady" className="block text-xs font-semibold text-slate-700 mb-1.5">
            GFCI Outlet Within 4 Feet
          </label>
          <select
            id="gfciReady"
            value={gfciReady}
            onChange={(e) => setGfciReady(e.target.value as GfciStatus)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none"
          >
            <option value="yes">Yes - 120V GFCI Ready</option>
            <option value="no">No Outlet Near Toilet</option>
          </select>
        </div>

        <div>
          <label htmlFor="householdSize" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Household Members: <strong>{members} {members === 1 ? "person" : "people"}</strong>
          </label>
          <input
            id="householdSize"
            type="range"
            min={1}
            max={6}
            value={members}
            onChange={(e) => setHouseholdSize(Number(e.target.value))}
            className="w-full accent-teal-600 mt-2"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-0.5">
            <span>1</span>
            <span>6</span>
          </div>
        </div>
      </div>

      <div id="bidetResult" className="space-y-3 pt-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
              Compatible Hardware Class
            </p>
            <p className="font-extrabold text-slate-900 leading-snug">{compatibleHardware}</p>
            <p className="text-xs text-slate-600 pt-0.5">{fitmentNote}</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Recommended Water Heater Architecture
            </p>
            <p className="font-extrabold text-slate-900 leading-snug">{heaterArchitecture}</p>
            <p className="text-xs text-slate-500 pt-0.5">
              {fiveYearElectricUsd > 0
                ? `Illustrative 5-yr standby + active power: ~$${fiveYearElectricUsd} (at $0.16/kWh)`
                : "Zero electrical draw ($0 5-yr power cost; runs on municipal line pressure)"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Estimated 5-Year Toilet Paper Reduction
            </p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {rollsSaved.toLocaleString()} rolls saved
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Illustrative ~75% cut from {fiveYearBaselineRolls.toLocaleString()} double rolls (~${grossPaperSavingsUsd.toLocaleString()} at $0.95/roll)
            </p>
          </div>

          <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
              Net 5-Year Cost vs Hardware + Power
            </p>
            <p className="text-2xl font-extrabold text-teal-900 mt-1">
              {isNetPositive
                ? `+$${netFiveYearDeltaUsd.toLocaleString()} Net Saved`
                : `-$${Math.abs(netFiveYearDeltaUsd).toLocaleString()} Net Upgrade Cost`}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Illustrative ${grossPaperSavingsUsd.toLocaleString()} paper offset vs ${hardwareCostUsd} hardware + ${fiveYearElectricUsd} 5-yr electricity
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
