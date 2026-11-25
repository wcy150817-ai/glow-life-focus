"use client";

import React, { useState } from "react";

type TeaClassKey = "green" | "white" | "oolong" | "black";
type BrewStyleKey = "western" | "gongfu" | "coldbrew";
type FlavorGoalKey = "ltheanine" | "balanced" | "brisk";

type TeaProfile = {
  label: string;
  oxidationNote: string;
  validatedBand: string;
  tempsC: Record<FlavorGoalKey, number>;
  dryGrams: Record<BrewStyleKey, Record<FlavorGoalKey, number>>;
  westernFirstSec: Record<FlavorGoalKey, number>;
  gongfuFirstSec: Record<FlavorGoalKey, number>;
  coldHours: Record<FlavorGoalKey, number>;
  westernSteepCount: number;
  gongfuSteepCount: number;
  illustrativeCostPerGram: number;
  chemistrySummary: Record<FlavorGoalKey, string>;
};

const TEA_PROFILES: Record<TeaClassKey, TeaProfile> = {
  green: {
    label: "Steamed/Pan-Fired Green Tea",
    oxidationNote: "Unoxidized (kill-green enzyme fixation via steam or wok pan-firing)",
    validatedBand: "70–80°C (158–176°F)",
    tempsC: { ltheanine: 70, balanced: 75, brisk: 80 },
    dryGrams: {
      western: { ltheanine: 2.5, balanced: 2.8, brisk: 3.2 },
      gongfu: { ltheanine: 3.5, balanced: 4.0, brisk: 4.5 },
      coldbrew: { ltheanine: 5.0, balanced: 5.5, brisk: 6.5 },
    },
    westernFirstSec: { ltheanine: 90, balanced: 120, brisk: 150 },
    gongfuFirstSec: { ltheanine: 20, balanced: 25, brisk: 35 },
    coldHours: { ltheanine: 6, balanced: 8, brisk: 10 },
    westernSteepCount: 3,
    gongfuSteepCount: 4,
    illustrativeCostPerGram: 0.22,
    chemistrySummary: {
      ltheanine:
        "70°C (158°F) dissolves savory L-theanine amino acids rapidly while keeping bitter epigallocatechin gallate (EGCG) and caffeine extraction restrained.",
      balanced:
        "75°C (167°F) balances sweet marine or chestnut aromatics with moderate catechin structure without scorching delicate chlorophyll.",
      brisk:
        "80°C (176°F) sits at the upper safe ceiling for green leaves, lifting briskness and morning caffeine before astringent tannin runaway starts above 85°C.",
    },
  },
  white: {
    label: "Silver Needle & White Peony",
    oxidationNote: "Minimally oxidized (5–10% passive air-withering of intact buds and young leaves)",
    validatedBand: "75–85°C (167–185°F)",
    tempsC: { ltheanine: 75, balanced: 80, brisk: 85 },
    dryGrams: {
      western: { ltheanine: 3.0, balanced: 3.2, brisk: 3.6 },
      gongfu: { ltheanine: 4.0, balanced: 4.5, brisk: 5.0 },
      coldbrew: { ltheanine: 5.5, balanced: 6.0, brisk: 7.0 },
    },
    westernFirstSec: { ltheanine: 150, balanced: 180, brisk: 210 },
    gongfuFirstSec: { ltheanine: 25, balanced: 35, brisk: 45 },
    coldHours: { ltheanine: 8, balanced: 10, brisk: 12 },
    westernSteepCount: 3,
    gongfuSteepCount: 5,
    illustrativeCostPerGram: 0.26,
    chemistrySummary: {
      ltheanine:
        "Downy trichome hairs on Silver Needle buds hold concentrated L-theanine; 75°C (167°F) yields nectar-like melon sweetness with minimal astringency.",
      balanced:
        "80°C (176°F) penetrates thicker White Peony (Bai Mudan) bud-and-leaf sets to layer hay, stone-fruit, and floral aromatics.",
      brisk:
        "85°C (185°F) accelerates caffeine release from unopened terminal buds—which naturally store strong alkaloid reserves—while preserving smooth body.",
    },
  },
  oolong: {
    label: "High-Mountain & Roasted Oolong",
    oxidationNote: "Semi-oxidized (15–75% bruised leaf margins, rolled into balls or twisted strips)",
    validatedBand: "85–95°C (185–203°F)",
    tempsC: { ltheanine: 85, balanced: 90, brisk: 95 },
    dryGrams: {
      western: { ltheanine: 3.0, balanced: 3.5, brisk: 4.0 },
      gongfu: { ltheanine: 5.0, balanced: 5.5, brisk: 6.0 },
      coldbrew: { ltheanine: 6.0, balanced: 6.5, brisk: 7.5 },
    },
    westernFirstSec: { ltheanine: 120, balanced: 150, brisk: 180 },
    gongfuFirstSec: { ltheanine: 20, balanced: 25, brisk: 35 },
    coldHours: { ltheanine: 8, balanced: 10, brisk: 12 },
    westernSteepCount: 4,
    gongfuSteepCount: 5,
    illustrativeCostPerGram: 0.25,
    chemistrySummary: {
      ltheanine:
        "85°C (185°F) gently uncoils lightly oxidized high-mountain oolongs, favoring orchid lactones and creamy L-theanine texture over roasted bite.",
      balanced:
        "90°C (194°F) supplies the thermal energy tightly rolled leaf balls need to unfurl progressively across 4 to 5 aromatic infusions.",
      brisk:
        "95°C (203°F) unlocks deep Maillard roast notes, mineral finish, and full caffeine extraction in charcoal-baked and darker strip oolongs.",
    },
  },
  black: {
    label: "Whole-Leaf Black Tea",
    oxidationNote: "Fully oxidized (85–100% polyphenol oxidase conversion into theaflavins & thearubigins)",
    validatedBand: "95–100°C (203–212°F)",
    tempsC: { ltheanine: 95, balanced: 97, brisk: 100 },
    dryGrams: {
      western: { ltheanine: 2.5, balanced: 2.8, brisk: 3.2 },
      gongfu: { ltheanine: 4.0, balanced: 4.5, brisk: 5.0 },
      coldbrew: { ltheanine: 5.5, balanced: 6.0, brisk: 7.0 },
    },
    westernFirstSec: { ltheanine: 150, balanced: 180, brisk: 240 },
    gongfuFirstSec: { ltheanine: 15, balanced: 20, brisk: 30 },
    coldHours: { ltheanine: 8, balanced: 10, brisk: 12 },
    westernSteepCount: 3,
    gongfuSteepCount: 5,
    illustrativeCostPerGram: 0.21,
    chemistrySummary: {
      ltheanine:
        "95°C (203°F) with shorter steep duration captures golden tip honey-malt sweetness and residual L-theanine before heavy tannic grip builds.",
      balanced:
        "97°C (207°F) develops brisk copper-red theaflavins and cocoa-floral aroma in orthodox whole-leaf Yunnan, Assam, or Keemun styles.",
      brisk:
        "100°C (212°F) rolling boil maximizes thearubigin body and morning caffeine while whole leaves still avoid the harsh 45-second dust dump of paper bags.",
    },
  },
};

function toFahrenheit(celsius: number): number {
  return Math.round((celsius * 9) / 5 + 32);
}

export function TeaSteepTempCalculator() {
  const [teaClass, setTeaClass] = useState<TeaClassKey>("oolong");
  const [brewStyle, setBrewStyle] = useState<BrewStyleKey>("western");
  const [flavorGoal, setFlavorGoal] = useState<FlavorGoalKey>("balanced");

  const profile = TEA_PROFILES[teaClass];
  const hotTempC = profile.tempsC[flavorGoal];
  const hotTempF = toFahrenheit(hotTempC);
  const dryGrams = profile.dryGrams[brewStyle][flavorGoal];

  // Temperature display & steep timing logic by vessel style
  let targetTempHeadline = `${hotTempF}°F (${hotTempC}°C)`;
  let targetTempSubnote = `Validated ${profile.validatedBand} hot band`;
  let firstSteepDisplay = "";
  let reSteepDisplay = "";
  let totalCupsEquivalent = 3;
  let steepCountLabel = "";

  if (brewStyle === "western") {
    const firstSec = profile.westernFirstSec[flavorGoal];
    const secondSec = firstSec + 35;
    const thirdSec = firstSec + 70;
    firstSteepDisplay = `${firstSec} sec (${(firstSec / 60).toFixed(1)} min)`;
    reSteepDisplay = `Steep 2: ${secondSec}s · Steep 3: ${thirdSec}s${
      profile.westernSteepCount === 4 ? ` · Steep 4: ${thirdSec + 40}s` : ""
    }`;
    totalCupsEquivalent = profile.westernSteepCount;
    steepCountLabel = `${profile.westernSteepCount} × 250 mL mugs from one ${dryGrams.toFixed(1)} g leaf dose`;
  } else if (brewStyle === "gongfu") {
    const firstSec = profile.gongfuFirstSec[flavorGoal];
    const rinseNote =
      teaClass === "oolong" ? "5s hot awaken rinse, then " : "";
    firstSteepDisplay = `${rinseNote}${firstSec} sec`;
    reSteepDisplay = `Steeps 2–${profile.gongfuSteepCount}: add +10s per infusion (${firstSec + 10}s → ${
      firstSec + 10 * (profile.gongfuSteepCount - 1)
    }s)`;
    totalCupsEquivalent = profile.gongfuSteepCount;
    steepCountLabel = `${profile.gongfuSteepCount} × 100 mL gaiwan infusions (${
      profile.gongfuSteepCount * 100
    } mL total)`;
  } else {
    const hours = profile.coldHours[flavorGoal];
    const seconds = hours * 3600;
    targetTempHeadline = `39°F (4°C) Fridge`;
    targetTempSubnote = `Cold extraction (vs ${hotTempF}°F / ${hotTempC}°C hot reference)`;
    firstSteepDisplay = `${hours} hrs (${seconds.toLocaleString()} sec)`;
    reSteepDisplay = `Re-steep pitcher: ${Math.max(4, hours - 2)} hrs chilled (2 × 500 mL batches = four 250 mL cups)`;
    totalCupsEquivalent = 4;
    steepCountLabel = `4 × 250 mL cups across two 500 mL cold-brew pulls`;
  }

  // Illustrative cost-per-serving math: multi-steep whole leaf vs single-use paper fannings bag
  const sessionLeafCost = dryGrams * profile.illustrativeCostPerGram;
  const wholeLeafCostPerServing = sessionLeafCost / totalCupsEquivalent;
  const singleUseBagCost = brewStyle === "coldbrew" ? 0.45 : 0.45;
  const savingsPercent = Math.max(
    0,
    Math.round(((singleUseBagCost - wholeLeafCostPerServing) / singleUseBagCost) * 100)
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          Interactive Water Temperature, Dry Leaf Ratio &amp; Re-Steep Cost Calculator
        </h2>
        <p className="text-xs text-slate-500">
          Select tea oxidation class, vessel volume, and extraction target to compute exact °F/°C water temperature, gram weight, progressive steep seconds, and multi-infusion cost per serving.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="teaClass"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Tea Oxidation Class
          </label>
          <select
            id="teaClass"
            value={teaClass}
            onChange={(e) => setTeaClass(e.target.value as TeaClassKey)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value="green">Steamed/Pan-Fired Green Tea</option>
            <option value="white">Silver Needle &amp; White Peony</option>
            <option value="oolong">High-Mountain &amp; Roasted Oolong</option>
            <option value="black">Whole-Leaf Black Tea</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="brewStyle"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Brewing Style &amp; Vessel
          </label>
          <select
            id="brewStyle"
            value={brewStyle}
            onChange={(e) => setBrewStyle(e.target.value as BrewStyleKey)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value="western">Western Mug 250 mL</option>
            <option value="gongfu">Gongfu Gaiwan 100 mL</option>
            <option value="coldbrew">Cold Brew Pitcher 500 mL</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="flavorGoal"
            className="block text-xs font-semibold text-slate-600 mb-1"
          >
            Flavor &amp; Extraction Goal
          </label>
          <select
            id="flavorGoal"
            value={flavorGoal}
            onChange={(e) => setFlavorGoal(e.target.value as FlavorGoalKey)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 focus:border-teal-600 focus:outline-none"
          >
            <option value="ltheanine">Max Sweet L-Theanine &amp; Low Bitterness</option>
            <option value="balanced">Balanced Aroma &amp; Body</option>
            <option value="brisk">Brisk High-Caffeine Morning Cup</option>
          </select>
        </div>
      </div>

      <div id="teaResult" className="space-y-4 pt-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="bg-teal-50/80 border border-teal-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-teal-800">
              Target Water Temp
            </p>
            <p className="text-xl font-extrabold text-teal-950 mt-1">
              {targetTempHeadline}
            </p>
            <p className="text-xs text-teal-900/90 mt-1">{targetTempSubnote}</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Exact Dry Leaf Grams
            </p>
            <p className="text-xl font-extrabold text-slate-900 mt-1">
              {dryGrams.toFixed(1)} g
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {brewStyle === "western"
                ? `1:${Math.round(250 / dryGrams)} leaf-to-water ratio (250 mL)`
                : brewStyle === "gongfu"
                ? `1:${Math.round(100 / dryGrams)} concentrated ratio (100 mL)`
                : `1:${Math.round(500 / dryGrams)} cold-steep ratio (500 mL)`}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              First &amp; Re-Steep Seconds
            </p>
            <p className="text-base font-extrabold text-slate-900 mt-1">
              {firstSteepDisplay}
            </p>
            <p className="text-xs text-slate-600 mt-1">{reSteepDisplay}</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Cost Per Serving (Illustrative)
            </p>
            <p className="text-xl font-extrabold text-slate-900 mt-1">
              ${wholeLeafCostPerServing.toFixed(2)} / steep
            </p>
            <p className="text-xs text-slate-600 mt-1">
              vs ~$0.45 single-use bag ({savingsPercent}% lower; {steepCountLabel})
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm text-slate-700 space-y-1.5 leading-relaxed">
          <p className="font-bold text-slate-900">
            Extraction Kinetics Note ({profile.label} &middot; {profile.oxidationNote}):
          </p>
          <p>
            {brewStyle === "coldbrew"
              ? `At 4°C (39°F) refrigerator temperatures, water-soluble L-theanine amino acids and sweet polysaccharides dissolve steadily over ${profile.coldHours[flavorGoal]} hours while gallated catechins (EGCG) and caffeine extract at roughly half their hot-water rate—producing zero-astringency liquor even from brisk green or black leaves.`
              : profile.chemistrySummary[flavorGoal]}
          </p>
          <p className="text-xs text-teal-800 font-medium">
            <strong>Illustrative Price Basis:</strong> Whole-leaf cost assumes $
            {profile.illustrativeCostPerGram.toFixed(2)}/g (${Math.round(profile.illustrativeCostPerGram * 100)} per 100 g pouch) re-steeped {totalCupsEquivalent} times (${sessionLeafCost.toFixed(2)} total dry leaf dose) versus a single-steep $0.45 boxed paper fannings bag discarded after 1 cup.
          </p>
        </div>
      </div>
    </div>
  );
}
