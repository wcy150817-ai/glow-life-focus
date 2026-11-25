"use client";

import React, { useState } from "react";

type HardwareClass = "budget_arm" | "modern_arm64" | "native_app";

export function VpnThroughputCostCalculator() {
  const [ispMbps, setIspMbps] = useState<number>(500);
  const [hwClass, setHwClass] = useState<HardwareClass>("modern_arm64");
  const [deviceCount, setDeviceCount] = useState<number>(8);

  const safeMbps = Math.min(1000, Math.max(50, Number.isFinite(ispMbps) ? ispMbps : 500));
  const safeDevices = Math.min(20, Math.max(1, Number.isFinite(deviceCount) ? Math.round(deviceCount) : 8));

  // Illustrative protocol throughput ceilings based on cipher & kernel execution profile
  let wgMbps = 0;
  let ovpnMbps = 0;
  let cpuNote = "";

  if (hwClass === "budget_arm") {
    wgMbps = Math.min(Math.round(safeMbps * 0.88), 190);
    ovpnMbps = Math.min(Math.round(safeMbps * 0.82), 38);
    cpuNote = "No AES-NI silicon: user-space OpenVPN saturates CPU cores around 20-50 Mbps.";
  } else if (hwClass === "modern_arm64") {
    wgMbps = Math.min(Math.round(safeMbps * 0.91), 820);
    ovpnMbps = Math.min(Math.round(safeMbps * 0.84), 185);
    cpuNote = "In-kernel multi-core WireGuard scales near gigabit; traditional user-space OpenVPN bottlenecks on tun context switches.";
  } else {
    wgMbps = Math.min(Math.round(safeMbps * 0.93), 930);
    ovpnMbps = Math.min(Math.round(safeMbps * 0.84), 460);
    cpuNote = "Desktop/mobile SoCs have fast single-core crypto, though WireGuard retains lower handshake & battery overhead.";
  }

  const wgRetentionPct = Math.round((wgMbps / safeMbps) * 100);
  const ovpnRetentionPct = Math.round((ovpnMbps / safeMbps) * 100);

  // Illustrative multi-year blended monthly plan math ($3.99/mo per 10-device pack vs $3.49/mo unlimited-device plan)
  const tenSlotPacksNeeded = Math.ceil(safeDevices / 10);
  const tenSlotMonthlyTotal = tenSlotPacksNeeded * 3.99;
  const tenSlotPerDevice = tenSlotMonthlyTotal / safeDevices;

  const unlimitedMonthlyTotal = 3.49;
  const unlimitedPerDevice = unlimitedMonthlyTotal / safeDevices;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          Interactive WireGuard vs OpenVPN Throughput, MTU &amp; Household Plan Calculator
        </h2>
        <p className="text-xs text-slate-500">
          Models typical single-tunnel encryption ceilings by processor class alongside illustrative multi-year household subscription math.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="ispMbps" className="block text-xs font-semibold text-slate-600 mb-1">
            Base ISP Download Speed: <strong>{safeMbps} Mbps</strong>
          </label>
          <input
            id="ispMbps"
            type="range"
            min={50}
            max={1000}
            step={25}
            value={safeMbps}
            onChange={(e) => setIspMbps(Number(e.target.value))}
            className="w-full accent-violet-600 mt-2"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1">
            <span>50 Mbps</span>
            <span>500 Mbps</span>
            <span>1,000 Mbps</span>
          </div>
        </div>

        <div>
          <label htmlFor="hwClass" className="block text-xs font-semibold text-slate-600 mb-1">
            Hardware Class
          </label>
          <select
            id="hwClass"
            value={hwClass}
            onChange={(e) => setHwClass(e.target.value as HardwareClass)}
            className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs sm:text-sm bg-white text-slate-800"
          >
            <option value="budget_arm">Budget ARM Travel/Home Router - No AES-NI</option>
            <option value="modern_arm64">Modern Quad-Core ARM64 Router</option>
            <option value="native_app">Laptop or Smartphone Native App</option>
          </select>
        </div>

        <div>
          <label htmlFor="deviceCount" className="block text-xs font-semibold text-slate-600 mb-1">
            Household Phones, Laptops &amp; TVs (1&ndash;20)
          </label>
          <input
            id="deviceCount"
            type="number"
            min={1}
            max={20}
            value={safeDevices}
            onChange={(e) => setDeviceCount(Number(e.target.value))}
            className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white text-slate-800"
          />
        </div>
      </div>

      <div id="vpnResult" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
        <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4">
          <p className="font-bold text-teal-950 text-xs uppercase tracking-wide">
            Est. WireGuard Speed
          </p>
          <p className="text-2xl font-extrabold text-teal-900 mt-1">~{wgMbps} Mbps</p>
          <p className="text-xs text-slate-600 mt-1">
            ~{wgRetentionPct}% of ISP link (in-kernel ChaCha20-Poly1305)
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="font-bold text-slate-900 text-xs uppercase tracking-wide">
            User-Space OpenVPN
          </p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">~{ovpnMbps} Mbps</p>
          <p className="text-xs text-slate-500 mt-1">
            ~{ovpnRetentionPct}% of ISP link (AES-256-GCM without DCO)
          </p>
        </div>

        <div className="bg-violet-50/70 border border-violet-200 rounded-xl p-4">
          <p className="font-bold text-violet-950 text-xs uppercase tracking-wide">
            Packet MTU Setting
          </p>
          <p className="text-2xl font-extrabold text-violet-950 mt-1">1420 bytes</p>
          <p className="text-xs text-slate-600 mt-1">
            ~48B WireGuard UDP header on 1500B WAN (vs ~60&ndash;64B+ OpenVPN)
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="font-bold text-slate-900 text-xs uppercase tracking-wide">
            Per-Device Cost ({safeDevices} Dev.)
          </p>
          <p className="text-lg font-extrabold text-slate-900 mt-1">
            ${tenSlotPerDevice.toFixed(2)} vs ${unlimitedPerDevice.toFixed(2)}/mo
          </p>
          <p className="text-xs text-slate-500 mt-1">
            10-slot (${tenSlotMonthlyTotal.toFixed(2)}/mo) vs Unlimited ($3.49/mo) illustrative; 1 router = 1 slot
          </p>
        </div>
      </div>

      <p className="text-xs text-slate-500 leading-relaxed bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2.5">
        <strong>Hardware Bottleneck Note:</strong> {cpuNote} Actual throughput also depends on server distance, Wi-Fi PHY link rate, and ISP peering congestion.
      </p>
    </div>
  );
}
