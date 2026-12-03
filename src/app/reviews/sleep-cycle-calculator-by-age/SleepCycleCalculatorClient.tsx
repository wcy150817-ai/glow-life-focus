"use client";

import React, { useState, useMemo } from "react";
import {
  AlarmClock,
  Check,
  Clock,
  Coffee,
  Copy,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";

type CalcMode = "wake-at" | "sleep-at" | "caffeine";

interface AgeProfile {
  id: string;
  label: string;
  shortLabel: string;
  recMinHrs: number;
  recMaxHrs: number;
  idealCycles: number[];
  note: string;
}

const AGE_PROFILES: AgeProfile[] = [
  {
    id: "child",
    label: "School Age (6–12 yrs)",
    shortLabel: "6–12 yrs",
    recMinHrs: 9,
    recMaxHrs: 12,
    idealCycles: [6, 7],
    note: "AASM recommends 9–12 hours per 24h for memory consolidation & growth.",
  },
  {
    id: "teen",
    label: "Teenager (13–17 yrs)",
    shortLabel: "13–17 yrs",
    recMinHrs: 8,
    recMaxHrs: 10,
    idealCycles: [6],
    note: "AASM recommends 8–10 hours; circadian phase naturally shifts later during puberty.",
  },
  {
    id: "young-adult",
    label: "Young Adult (18–25 yrs)",
    shortLabel: "18–25 yrs",
    recMinHrs: 7,
    recMaxHrs: 9,
    idealCycles: [5, 6],
    note: "NSF/AASM recommend 7–9 hours (5–6 full 90-minute cycles).",
  },
  {
    id: "adult",
    label: "Adult (26–64 yrs)",
    shortLabel: "26–64 yrs",
    recMinHrs: 7,
    recMaxHrs: 9,
    idealCycles: [5, 6],
    note: "AASM recommends 7+ hours regularly; 5 cycles (7.5h) or 6 cycles (9h) minimizes grogginess.",
  },
  {
    id: "older-adult",
    label: "Older Adult (65+ yrs)",
    shortLabel: "65+ yrs",
    recMinHrs: 7,
    recMaxHrs: 8,
    idealCycles: [5],
    note: "NSF recommends 7–8 hours; sleep architecture becomes lighter with earlier wake times.",
  },
];

const CAFFEINE_DRINKS = [
  { label: "Brewed Coffee (8 oz · 95 mg)", mg: 95 },
  { label: "Large Coffee / Cold Brew (16 oz · 200 mg)", mg: 200 },
  { label: "Double Espresso / Latte (150 mg)", mg: 150 },
  { label: "Energy Drink (160 mg)", mg: 160 },
  { label: "Black Tea (47 mg)", mg: 47 },
  { label: "Green Tea / Matcha (35 mg)", mg: 35 },
];

function parseTimeToMins(t: string): number {
  const [hStr, mStr] = t.split(":");
  const h = Number(hStr) || 0;
  const m = Number(mStr) || 0;
  return ((h % 24) * 60 + (m % 60) + 1440) % 1440;
}

function formatMins12h(totalMins: number): string {
  const norm = ((Math.round(totalMins) % 1440) + 1440) % 1440;
  const h24 = Math.floor(norm / 60);
  const m = norm % 60;
  const ampm = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
}

export function SleepCycleCalculatorClient() {
  const [mode, setMode] = useState<CalcMode>("wake-at");
  const [ageId, setAgeId] = useState<string>("adult");
  const [wakeTime, setWakeTime] = useState<string>("06:30");
  const [bedTime, setBedTime] = useState<string>("22:45");
  const [latencyMins, setLatencyMins] = useState<number>(15);
  const [cycleMins, setCycleMins] = useState<number>(90);

  // Caffeine mode inputs
  const [drinkMg, setDrinkMg] = useState<number>(200);
  const [lastDrinkTime, setLastDrinkTime] = useState<string>("14:00");
  const [copied, setCopied] = useState<boolean>(false);

  const ageProfile = useMemo(
    () => AGE_PROFILES.find((a) => a.id === ageId) || AGE_PROFILES[3],
    [ageId]
  );

  const cycleCounts = useMemo(
    () => (ageProfile.id === "child" ? [7, 6, 5, 4] : [6, 5, 4, 3]),
    [ageProfile.id]
  );

  const results = useMemo(() => {
    const anchorMins =
      mode === "sleep-at" ? parseTimeToMins(bedTime) : parseTimeToMins(wakeTime);

    return cycleCounts.map((cycles) => {
      const sleepDurationMins = cycles * cycleMins;
      const hrs = sleepDurationMins / 60;
      const targetMins =
        mode === "sleep-at"
          ? anchorMins + latencyMins + sleepDurationMins
          : anchorMins - sleepDurationMins - latencyMins;

      const isOptimal = ageProfile.idealCycles.includes(cycles);
      const isAcceptable = hrs >= ageProfile.recMinHrs - 0.5 && hrs <= ageProfile.recMaxHrs + 0.5;

      return {
        cycles,
        hrs,
        timeFormatted: formatMins12h(targetMins),
        targetMins,
        tier: isOptimal ? "optimal" : isAcceptable ? "good" : "short",
      };
    });
  }, [mode, wakeTime, bedTime, latencyMins, cycleMins, cycleCounts, ageProfile]);

  const primaryPick = useMemo(
    () => results.find((r) => r.tier === "optimal") || results[1] || results[0],
    [results]
  );

  // Wind-down timeline derived from optimal bedtime
  const optimalBedMins = useMemo(() => {
    if (mode === "sleep-at") return parseTimeToMins(bedTime);
    return primaryPick ? primaryPick.targetMins : parseTimeToMins("22:45");
  }, [mode, bedTime, primaryPick]);

  // Caffeine pharmacokinetics (5.5h average adult half-life)
  const caffeineStats = useMemo(() => {
    const drinkM = parseTimeToMins(lastDrinkTime);
    let diffMins = optimalBedMins - drinkM;
    if (diffMins <= 0) diffMins += 1440;
    const hoursElapsed = diffMins / 60;
    const remainingMg = drinkMg * Math.pow(0.5, hoursElapsed / 5.5);
    // Recommended cutoff: <= 40 mg remaining at bedtime (or at least 8h prior)
    const hoursToSafe = drinkMg > 40 ? 5.5 * Math.log2(drinkMg / 40) : 0;
    const cutoffMins = optimalBedMins - Math.max(8, Math.ceil(hoursToSafe)) * 60;
    return {
      hoursElapsed,
      remainingMg,
      cutoffFormatted: formatMins12h(cutoffMins),
      isSafe: remainingMg <= 45,
    };
  }, [drinkMg, lastDrinkTime, optimalBedMins]);

  const handleSleepNow = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    setBedTime(`${hh}:${mm}`);
    setMode("sleep-at");
  };

  const handleCopySchedule = () => {
    const lines = [
      `GlowLifeFocus Sleep Cycle Schedule (${ageProfile.label})`,
      mode === "sleep-at"
        ? `Bedtime: ${formatMins12h(parseTimeToMins(bedTime))} (+${latencyMins}m to fall asleep)`
        : `Wake-up Alarm: ${formatMins12h(parseTimeToMins(wakeTime))} (${latencyMins}m fall-asleep buffer)`,
      ...results.map(
        (r) =>
          `- ${r.timeFormatted} (${r.cycles} cycles · ${r.hrs.toFixed(1)} hrs)${
            r.tier === "optimal" ? " [BEST FOR AGE]" : ""
          }`
      ),
      `Caffeine Cutoff: ${caffeineStats.cutoffFormatted} | Dim Screens: ${formatMins12h(
        optimalBedMins - 60
      )}`,
    ];
    navigator.clipboard?.writeText(lines.join("\n")).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <section
      id="sleep-cycle-calculator"
      className="bg-white rounded-3xl border border-sky-200/90 shadow-md overflow-hidden"
    >
      {/* Bright Sunrise Header */}
      <div
        className="px-6 py-5 border-b border-sky-100 flex flex-wrap items-center justify-between gap-3"
        style={{
          background:
            "linear-gradient(135deg, #eff6ff 0%, #f0fdfa 52%, #fffbeb 100%)",
        }}
      >
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-600 text-white text-[11px] font-extrabold tracking-wide">
            <Sparkles className="w-3 h-3" /> AASM / NSF AGE-CALIBRATED CALCULATOR
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1.5">
            Sleep Cycle Calculator by Age &amp; Caffeine Cutoff
          </h2>
        </div>

        <button
          type="button"
          onClick={handleCopySchedule}
          className="px-3.5 py-2 rounded-xl border border-teal-200 bg-white hover:bg-teal-50 text-teal-800 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer shadow-xs"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? "Schedule Copied!" : "Copy Sleep Plan"}</span>
        </button>
      </div>

      <div className="p-5 sm:p-7 space-y-6">
        {/* Mode Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            {
              id: "wake-at" as const,
              title: "I Need to Wake Up At...",
              sub: "Find best bedtimes",
              icon: Sun,
            },
            {
              id: "sleep-at" as const,
              title: "If I Go to Bed At...",
              sub: "Find best alarm times",
              icon: Moon,
            },
            {
              id: "caffeine" as const,
              title: "Caffeine Cutoff Planner",
              sub: "5.5h half-life math",
              icon: Coffee,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`p-3.5 rounded-2xl border text-left transition flex items-center gap-3 cursor-pointer ${
                  active
                    ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50/70"
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${active ? "text-amber-200" : "text-teal-600"}`} />
                <div>
                  <div className="text-sm font-extrabold leading-tight">{tab.title}</div>
                  <div className={`text-[11px] mt-0.5 ${active ? "text-teal-100" : "text-slate-500"}`}>
                    {tab.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Age Group Selector Pills */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              1. Select Age Group (Sets Optimal Sleep Duration)
            </label>
            <span className="text-xs font-semibold text-teal-700">
              Recommended: {ageProfile.recMinHrs}–{ageProfile.recMaxHrs} hrs / night
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {AGE_PROFILES.map((ap) => {
              const active = ap.id === ageId;
              return (
                <button
                  key={ap.id}
                  type="button"
                  onClick={() => setAgeId(ap.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    active
                      ? "bg-sky-600 text-white border-sky-600 shadow-xs"
                      : "bg-white text-slate-700 border-slate-200 hover:border-sky-300"
                  }`}
                >
                  {ap.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-500">{ageProfile.note}</p>
        </div>

        {/* Interactive Inputs Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
          {mode !== "sleep-at" ? (
            <div>
              <label
                htmlFor="wake-time-input"
                className="block text-xs font-bold text-slate-700 mb-1.5"
              >
                Target Wake-Up Alarm Time
              </label>
              <input
                id="wake-time-input"
                type="time"
                value={wakeTime}
                onChange={(e) => setWakeTime(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold text-base focus:outline-none focus:border-teal-600"
              />
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="bed-time-input"
                  className="text-xs font-bold text-slate-700"
                >
                  Planned Bedtime
                </label>
                <button
                  type="button"
                  onClick={handleSleepNow}
                  className="text-[11px] font-bold text-teal-700 underline cursor-pointer"
                >
                  Use Current Time
                </button>
              </div>
              <input
                id="bed-time-input"
                type="time"
                value={bedTime}
                onChange={(e) => setBedTime(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold text-base focus:outline-none focus:border-teal-600"
              />
            </div>
          )}

          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
              <label htmlFor="latency-slider">Time to Fall Asleep</label>
              <span className="text-teal-700 font-mono">{latencyMins} min</span>
            </div>
            <input
              id="latency-slider"
              type="range"
              min={5}
              max={45}
              step={1}
              value={latencyMins}
              onChange={(e) => setLatencyMins(Number(e.target.value))}
              className="w-full accent-teal-600 mt-2"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>5m (Fast)</span>
              <span>15m (Avg)</span>
              <span>45m (Slow)</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
              <label htmlFor="cycle-slider">Sleep Cycle Length</label>
              <span className="text-teal-700 font-mono">{cycleMins} min</span>
            </div>
            <input
              id="cycle-slider"
              type="range"
              min={80}
              max={110}
              step={5}
              value={cycleMins}
              onChange={(e) => setCycleMins(Number(e.target.value))}
              className="w-full accent-teal-600 mt-2"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>80m</span>
              <span>90m (Standard)</span>
              <span>110m</span>
            </div>
          </div>
        </div>

        {/* Caffeine Mode Extra Controls */}
        {mode === "caffeine" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
            <div>
              <label
                htmlFor="caffeine-drink"
                className="block text-xs font-bold text-amber-950 mb-1.5"
              >
                Last Caffeinated Drink
              </label>
              <select
                id="caffeine-drink"
                value={drinkMg}
                onChange={(e) => setDrinkMg(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-amber-300 bg-white text-slate-900 text-sm font-semibold"
              >
                {CAFFEINE_DRINKS.map((d) => (
                  <option key={d.label} value={d.mg}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="last-drink-time"
                className="block text-xs font-bold text-amber-950 mb-1.5"
              >
                Time You Finished That Drink
              </label>
              <input
                id="last-drink-time"
                type="time"
                value={lastDrinkTime}
                onChange={(e) => setLastDrinkTime(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-amber-300 bg-white text-slate-900 font-bold text-base"
              />
            </div>
            <div className="md:col-span-2 rounded-xl bg-white border border-amber-200 p-3.5 text-sm text-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div>
                At your optimal bedtime (<strong>{formatMins12h(optimalBedMins)}</strong>,{" "}
                {caffeineStats.hoursElapsed.toFixed(1)} hrs later), roughly{" "}
                <strong className={caffeineStats.isSafe ? "text-emerald-700" : "text-rose-700"}>
                  {Math.round(caffeineStats.remainingMg)} mg of active caffeine
                </strong>{" "}
                remains in your bloodstream.
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                  caffeineStats.isSafe
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-rose-100 text-rose-800"
                }`}
              >
                {caffeineStats.isSafe
                  ? "✅ Safe for Deep Sleep"
                  : `⚠️ Move Last Cup Before ${caffeineStats.cutoffFormatted}`}
              </span>
            </div>
          </div>
        )}

        {/* Primary Results Grid */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
              <AlarmClock className="w-4 h-4 text-teal-600" />
              {mode === "sleep-at"
                ? `Best Wake-Up Times (Sleeping at ${formatMins12h(parseTimeToMins(bedTime))} + ${latencyMins}m onset)`
                : `Best Bedtimes to Wake Up Refreshed at ${formatMins12h(parseTimeToMins(wakeTime))}`}
            </h3>
            {mode !== "sleep-at" && (
              <button
                type="button"
                onClick={handleSleepNow}
                className="text-xs font-bold text-sky-700 hover:underline cursor-pointer"
              >
                Going to sleep right now? Click here &rarr;
              </button>
            )}
          </div>

          <div
            id="sleep-results-grid"
            className="grid grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {results.map((r) => {
              const isOpt = r.tier === "optimal";
              const isGood = r.tier === "good";
              return (
                <div
                  key={r.cycles}
                  className={`rounded-2xl border p-4 transition ${
                    isOpt
                      ? "bg-emerald-50/90 border-emerald-400 shadow-sm ring-1 ring-emerald-200"
                      : isGood
                      ? "bg-sky-50/60 border-sky-200"
                      : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        isOpt
                          ? "bg-emerald-600 text-white"
                          : isGood
                          ? "bg-sky-100 text-sky-800"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {isOpt ? "Best for Age" : isGood ? "Good Fit" : "Short Sleep"}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-500">
                      {r.cycles} cyc
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2.5 tracking-tight">
                    {r.timeFormatted}
                  </div>
                  <div className="text-xs font-semibold text-slate-600 mt-1">
                    {r.hrs.toFixed(1)} hrs actual sleep
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Visual Evening Wind-Down Timeline */}
        <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 space-y-2.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-sky-600" />
            Your Personalized Wind-Down Schedule ({ageProfile.shortLabel})
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="bg-white rounded-xl border border-sky-100 p-3">
              <div className="text-[11px] font-semibold text-slate-500">☕ Caffeine Cutoff</div>
              <div className="text-base font-black text-amber-700 mt-0.5">
                {caffeineStats.cutoffFormatted}
              </div>
              <div className="text-[11px] text-slate-500">8–10h before bed</div>
            </div>
            <div className="bg-white rounded-xl border border-sky-100 p-3">
              <div className="text-[11px] font-semibold text-slate-500">📱 Dim Screens</div>
              <div className="text-base font-black text-sky-700 mt-0.5">
                {formatMins12h(optimalBedMins - 60)}
              </div>
              <div className="text-[11px] text-slate-500">Protect melatonin</div>
            </div>
            <div className="bg-white rounded-xl border border-sky-100 p-3">
              <div className="text-[11px] font-semibold text-slate-500">🛏️ Get Into Bed</div>
              <div className="text-base font-black text-teal-700 mt-0.5">
                {formatMins12h(optimalBedMins)}
              </div>
              <div className="text-[11px] text-slate-500">+{latencyMins}m to drift off</div>
            </div>
            <div className="bg-white rounded-xl border border-sky-100 p-3">
              <div className="text-[11px] font-semibold text-slate-500">🌅 Wake Refreshed</div>
              <div className="text-base font-black text-emerald-700 mt-0.5">
                {mode === "sleep-at"
                  ? primaryPick?.timeFormatted
                  : formatMins12h(parseTimeToMins(wakeTime))}
              </div>
              <div className="text-[11px] text-slate-500">End of REM cycle</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
