"use client";

import React, { useState } from "react";

export function PowerBankWhCalculator() {
  const [mahCap, setMahCap] = useState<number>(20000);
  const [cellVolt, setCellVolt] = useState<number>(3.7);
  const [deviceWh, setDeviceWh] = useState<number>(55);

  const ratedWh = (mahCap * cellVolt) / 1000;
  const usableWh = ratedWh * 0.78;
  const minUsableWh = ratedWh * 0.72;
  const maxUsableWh = ratedWh * 0.85;
  const fullRecharges = usableWh / deviceWh;

  let faaBadgeText = "";
  let faaRuleDetail = "";
  let faaBadgeStyle = "";

  if (ratedWh <= 100) {
    faaBadgeText = "Carry-On OK (\u2264100 Wh)";
    faaRuleDetail =
      "Cleared for cabin carry-on baggage without airline approval. Strictly prohibited in checked luggage due to cargo thermal runaway risk.";
    faaBadgeStyle = "bg-emerald-50 text-emerald-900 border-emerald-300";
  } else if (ratedWh <= 160) {
    faaBadgeText = "Airline Approval Required (101\u2013160 Wh)";
    faaRuleDetail =
      "Requires explicit airline operator approval before boarding. Capped at 2 spare packs per passenger in carry-on only; never allowed in checked bags.";
    faaBadgeStyle = "bg-amber-50 text-amber-900 border-amber-300";
  } else {
    faaBadgeText = "Banned on Passenger Flights (\u003e160 Wh)";
    faaRuleDetail =
      "Exceeds the 160 Wh FAA/TSA passenger aircraft limit in both cabin and checked baggage. Restricted to ground, RV, or overland travel.";
    faaBadgeStyle = "bg-rose-50 text-rose-900 border-rose-300";
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          FAA Watt-Hour (Wh) &amp; Real Usable Capacity Calculator
        </h2>
        <p className="text-xs text-slate-500">
          Converts marketed mAh into aviation-regulated Watt-hours and applies a realistic 78% DC-to-DC boost conversion efficiency to estimate net device recharges.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="mahCap" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Listed Battery Capacity (mAh)
          </label>
          <select
            id="mahCap"
            value={mahCap}
            onChange={(e) => setMahCap(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none"
          >
            <option value={5000}>5,000 mAh (Pocket / Qi2 Slim)</option>
            <option value={10000}>10,000 mAh (Daily Commuter)</option>
            <option value={20000}>20,000 mAh (Standard Travel)</option>
            <option value={25000}>25,000 mAh (Multi-Port Laptop)</option>
            <option value={27000}>27,000 mAh (99.9 Wh Flight Ceiling)</option>
            <option value={30000}>30,000 mAh (Extended Field Pack)</option>
            <option value={50000}>50,000 mAh (Camp / Station Pack)</option>
          </select>
        </div>

        <div>
          <label htmlFor="cellVolt" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Cell Chemistry Nominal Voltage
          </label>
          <select
            id="cellVolt"
            value={cellVolt}
            onChange={(e) => setCellVolt(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none"
          >
            <option value={3.7}>Standard Li-Ion / Li-Po (3.7V)</option>
            <option value={3.2}>LiFePO4 Iron Phosphate (3.2V)</option>
          </select>
        </div>

        <div>
          <label htmlFor="deviceWh" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Target Device Battery Wh
          </label>
          <select
            id="deviceWh"
            value={deviceWh}
            onChange={(e) => setDeviceWh(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none"
          >
            <option value={15}>Smartphone (~15 Wh)</option>
            <option value={30}>Tablet (~30 Wh)</option>
            <option value={55}>13–14 in Laptop (~55 Wh)</option>
            <option value={99}>16 in Workstation (~99 Wh)</option>
          </select>
        </div>
      </div>

      <div id="whResult" className="space-y-4 pt-1">
        <div className={`rounded-xl border p-4 space-y-1 ${faaBadgeStyle}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider">
              FAA / TSA Passenger Flight Status
            </span>
            <span className="inline-flex items-center rounded-lg bg-white/80 px-2.5 py-1 text-xs font-black border border-current/20">
              {faaBadgeText}
            </span>
          </div>
          <p className="text-xs leading-relaxed opacity-90">{faaRuleDetail}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="font-bold text-slate-900">Exact Rated Watt-Hours</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {ratedWh.toFixed(1)} Wh
            </p>
            <p className="text-xs text-slate-500 mt-1">
              ({mahCap.toLocaleString()} mAh &times; {cellVolt.toFixed(1)}V) &divide; 1,000
            </p>
          </div>

          <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4">
            <p className="font-bold text-teal-900">Real Usable Output (~78%)</p>
            <p className="text-2xl font-extrabold text-teal-900 mt-1">
              {usableWh.toFixed(1)} Wh
            </p>
            <p className="text-xs text-slate-600 mt-1">
              72%&ndash;85% DC-DC range: {minUsableWh.toFixed(1)}&ndash;{maxUsableWh.toFixed(1)} Wh
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="font-bold text-slate-900">Est. Full Device Recharges</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {fullRecharges.toFixed(2)}&times;
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Into a ~{deviceWh} Wh battery (idle / sleep charge)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
