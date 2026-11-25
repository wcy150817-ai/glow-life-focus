"use client";

import React, { useState } from "react";

type ScreenTech = "amoled-gesture" | "amoled-aod" | "mip";
type GnssMode = "l1" | "dual";

export function SmartwatchBatteryEstimator() {
  const [screenTech, setScreenTech] = useState<ScreenTech>("amoled-gesture");
  const [gpsHoursWeek, setGpsHoursWeek] = useState<number>(6);
  const [gnssMode, setGnssMode] = useState<GnssMode>("dual");

  const clampedWeeklyHours = Math.min(20, Math.max(0, gpsHoursWeek));
  const dailyGpsHours = clampedWeeklyHours / 7;
  const standbyFraction = (24 - dailyGpsHours) / 24;

  // Baseline smartwatch standby drain (%/24h) and continuous GNSS tracking drain (%/hr)
  // Grounded in typical 420-500 mAh outdoor watch cells across emissive OLED vs reflective MIP architectures
  const powerProfiles: Record<
    ScreenTech,
    {
      standbyPctPerDay: number;
      l1PctPerHour: number;
      dualPctPerHour: number;
      readabilityTitle: string;
      readabilityDetail: string;
    }
  > = {
    "amoled-gesture": {
      standbyPctPerDay: 9.5, // ~10.5 days pure standby
      l1PctPerHour: 3.1, // ~32 hrs continuous L1 GPS
      dualPctPerHour: 4.5, // ~22 hrs continuous L1+L5 GPS
      readabilityTitle: "Crisp Shade & Map Contrast; Gesture Delay on Bars",
      readabilityDetail:
        "1,000–2,000+ nit burst cuts through midday sun during wrist raises, with vivid multi-color topo maps under forest canopy, but blanks between glances.",
    },
    "amoled-aod": {
      standbyPctPerDay: 24.5, // ~4.1 days standby with dimmed persistent watchface
      l1PctPerHour: 4.1, // ~24 hrs continuous GPS with active wrist display
      dualPctPerHour: 5.5, // ~18 hrs continuous L1+L5 GPS with AOD
      readabilityTitle: "Full-Time Glanceable Vividness at Steep mAh Cost",
      readabilityDetail:
        "Eliminates wrist-flick lag during interval splits or handlebar riding, yet persistent pixel emission cuts multi-day trail autonomy by more than half.",
    },
    mip: {
      standbyPctPerDay: 4.2, // ~23.8 days pure smartwatch standby
      l1PctPerHour: 1.5, // ~66 hrs continuous L1 GPS
      dualPctPerHour: 2.2, // ~45 hrs continuous L1+L5 GPS
      readabilityTitle: "Zero-Watt Direct Sun Clarity; Muted Indoors",
      readabilityDetail:
        "Reflects harsh alpine, snow, and desert glare without backlight drain and stays visible 24/7 at any angle, trading off lower resolution and a 64-color palette.",
    },
  };

  const selected = powerProfiles[screenTech];
  const hourlyGnssPct = gnssMode === "dual" ? selected.dualPctPerHour : selected.l1PctPerHour;
  const totalDailyPct = standbyFraction * selected.standbyPctPerDay + dailyGpsHours * hourlyGnssPct;

  const realWorldDays = Math.max(1.2, 100 / totalDailyPct);
  const continuousGpsHours = Math.round(100 / hourlyGnssPct);
  const monthlyCycles = (30.44 / realWorldDays).toFixed(1);
  const threeYearCycles = Math.round((365 * 3) / realWorldDays);

  const highExposureProfile = clampedWeeklyHours >= 8 || (gnssMode === "dual" && clampedWeeklyHours >= 5);
  const waterRatingBadge = highExposureProfile
    ? "10 ATM Surf / Snorkel (ISO 22810)"
    : "5 ATM Pool Swim (ISO 22810)";
  const waterRatingNote = highExposureProfile
    ? "High weekly outdoor volume benefits from 10 ATM (100m static pressure) gasket reinforcement for surfing, whitewater, snorkeling, and heavy canyon rain—still distinct from ISO 6425 scuba."
    : "5 ATM (50m static pressure) covers rain, showering, and calm pool or open-water lap swims; step up to 10 ATM if adding surfing, wakeboarding, or high-velocity water impact.";

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          Interactive Outdoor Smartwatch Battery, GNSS Drain &amp; ATM Estimator
        </h2>
        <p className="text-xs text-slate-500">
          Model illustrative recharge intervals, monthly lithium cycles, and ISO 22810 seal tiers across display and satellite configurations.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="screenTech" className="block text-xs font-semibold text-slate-600 mb-1.5">
            Display Type
          </label>
          <select
            id="screenTech"
            value={screenTech}
            onChange={(e) => setScreenTech(e.target.value as ScreenTech)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm font-medium text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value="amoled-gesture">High-Nit AMOLED - Gesture Wake</option>
            <option value="amoled-aod">AMOLED - Always-On Display Enabled</option>
            <option value="mip">Transflective MIP Sunlight Display</option>
          </select>
        </div>

        <div>
          <label htmlFor="gpsHoursWeek" className="block text-xs font-semibold text-slate-600 mb-1.5">
            Weekly GPS Workout Hours: <strong>{clampedWeeklyHours} hrs/wk</strong>
          </label>
          <input
            id="gpsHoursWeek"
            type="range"
            min={0}
            max={20}
            step={1}
            value={clampedWeeklyHours}
            onChange={(e) => setGpsHoursWeek(Number(e.target.value))}
            className="w-full accent-teal-600 mt-1.5"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-0.5">
            <span>0 hrs</span>
            <span>10 hrs</span>
            <span>20 hrs</span>
          </div>
        </div>

        <div>
          <label htmlFor="gnssMode" className="block text-xs font-semibold text-slate-600 mb-1.5">
            GNSS Precision Mode
          </label>
          <select
            id="gnssMode"
            value={gnssMode}
            onChange={(e) => setGnssMode(e.target.value as GnssMode)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm font-medium text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value="l1">Single-Band L1 GPS</option>
            <option value="dual">Dual-Band L1+L5 Multi-GNSS</option>
          </select>
        </div>
      </div>

      <div id="watchResult" className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-1">
        <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-1">
          <p className="text-xs font-bold uppercase tracking-wide text-teal-900">
            Real-World Days Between Charges
          </p>
          <p className="text-2xl font-extrabold text-teal-950">
            ~{realWorldDays.toFixed(1)} days
          </p>
          <p className="text-xs text-slate-600">
            Est. ~{continuousGpsHours} hrs continuous {gnssMode === "dual" ? "L1+L5" : "Single-Band L1"} GPS tracking (~{totalDailyPct.toFixed(1)}%/day blended draw)
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
            Monthly Charge Cycles
          </p>
          <p className="text-2xl font-extrabold text-slate-900">
            {monthlyCycles} cycles / mo
          </p>
          <p className="text-xs text-slate-500">
            ~{threeYearCycles} cumulative charge cycles over 3 years (typical Li-ion 80% health threshold: 300–500 cycles)
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
            Recommended Water Rating
          </p>
          <p className="text-base font-extrabold text-slate-900">{waterRatingBadge}</p>
          <p className="text-xs text-slate-600 leading-relaxed">{waterRatingNote}</p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
            Display Readability Verdict
          </p>
          <p className="text-base font-extrabold text-slate-900">{selected.readabilityTitle}</p>
          <p className="text-xs text-slate-600 leading-relaxed">{selected.readabilityDetail}</p>
        </div>
      </div>
    </div>
  );
}
