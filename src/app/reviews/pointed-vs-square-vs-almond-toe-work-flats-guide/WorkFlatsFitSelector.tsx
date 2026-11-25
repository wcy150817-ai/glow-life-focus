"use client";

import React, { useState } from "react";

type ForefootProfile = "narrow_medium" | "wide_mild" | "bunion_neuroma";
type DailySteps = "desk_low" | "hybrid_mid" | "transit_high";

interface FitRecommendation {
  toeBoxTitle: string;
  sizeTip: string;
  heelDropTitle: string;
  outsoleNote: string;
  upperTitle: string;
  upperNote: string;
  summaryTakeaway: string;
}

const FIT_MATRIX: Record<ForefootProfile, Record<DailySteps, FitRecommendation>> = {
  narrow_medium: {
    desk_low: {
      toeBoxTitle: "Soft-Taper Almond or Extended-Point Last",
      sizeTip:
        "True-to-size in almond or square silhouettes; add 0.5 size (or verify an elongated dummy-point toe spring) only in sharp pointed lasts if your second toe exceeds your big toe.",
      heelDropTitle: "6–10 mm Micro-Heel (Skip 0–2 mm Paper-Flats)",
      outsoleNote:
        "Even under 3,000 indoor steps, a 6–10 mm micro-stack with a 4 mm cushioned footbed prevents calcaneal bruise on concrete or tile corridors.",
      upperTitle: "Soft Lambskin, Kid Suede, or Supple Calfskin",
      upperNote:
        "Low forefoot splay tolerates structured vamps, though lambskin linings still minimize heel-counter friction without hosiery.",
      summaryTakeaway:
        "Low lateral MTP pressure allows tailored pointed or almond silhouettes, provided the outsole retains a 6–10 mm pitch rather than a dead-flat 1 mm wafer sole.",
    },
    hybrid_mid: {
      toeBoxTitle: "Soft-Taper Almond or Tailored Square Toe",
      sizeTip:
        "Select true length in square/almond lasts; if choosing pointed flats for transit days, size up 0.5 and add an ultra-thin heel grip to keep the ball flex line aligned.",
      heelDropTitle: "8–15 mm Micro-Stack or Low Block Heel",
      outsoleNote:
        "Offsets Achilles and plantar fascia tension across 3,000–7,500 mixed subway, sidewalk, and office steps; pair with a textured TPU or rubber forepart.",
      upperTitle: "Soft Nappa Lambskin or Engineered Stretch Knit",
      upperNote:
        "Accommodates 4%–6% afternoon forefoot volume expansion without pinching the fifth-toe margin.",
      summaryTakeaway:
        "Prioritize soft-taper almond or tailored square fronts paired with an 8–15 mm heel drop so afternoon swelling never crowds the distal phalanges.",
    },
    transit_high: {
      toeBoxTitle: "Tailored Square or Anatomical Round Toe",
      sizeTip:
        "Maintain 10–12 mm (thumb-width) clearance ahead of your longest toe; avoid narrow pointed tapers that compound repetitive push-off shear past 8,000 steps.",
      heelDropTitle: "10–20 mm Low Block Heel + Cushioned TPU Sole",
      outsoleNote:
        "Broad heel base disperses heel-strike ground-reaction force on pavement while unloading calf and plantar aponeurosis strain.",
      upperTitle: "Breathable Lambskin or Unlined Stretch Knit",
      upperNote:
        "Avoid stiff glazed patent uppers, which trap heat and resist flexing across 8,000+ metatarsal hinge cycles.",
      summaryTakeaway:
        "High-mileage hard-floor days demand parallel forefoot splay and a 10–20 mm cushioned low block heel rather than zero-drop ballet wafers.",
    },
  },
  wide_mild: {
    desk_low: {
      toeBoxTitle: "Tailored Square or Wide-Fit Soft Almond Toe",
      sizeTip:
        "Choose designated Wide (C/D) widths when offered, or go up 0.5 size in soft almond lasts; skip short-vamp narrow pointed shoes whose taper starts at the MTP hinge.",
      heelDropTitle: "6–12 mm Micro-Heel Drop",
      outsoleNote:
        "Keeps center-of-pressure balanced between heel and forefoot without pitching excess body weight onto widened metatarsal heads.",
      upperTitle: "Soft Lambskin or Split Suede (No Stiff Binding)",
      upperNote:
        "Verify the vamp topline seam sits behind—not directly across—the medial 1st MTP prominence.",
      summaryTakeaway:
        "A square or wide-last almond box preserves straight 1st-ray alignment while lambskin vamps relax smoothly over mild hallux valgus contours.",
    },
    hybrid_mid: {
      toeBoxTitle: "Broad Square or Anatomical Round Toe Box",
      sizeTip:
        "Target wide-friendly lasts with full ball-girth volume; check standing 4 PM width so the 1st and 5th metatarsal heads do not overhang the insole perimeter.",
      heelDropTitle: "8–15 mm Micro/Low Block Heel (Avoid 0–2 mm Flats)",
      outsoleNote:
        "Reduces plantar fascia tension while keeping forefoot load low enough to prevent metatarsal head irritation during commuter walks.",
      upperTitle: "Unlined/Soft Lambskin or Stretch-Knit Upper",
      upperNote:
        "Rigid PU patent and stiff grosgrain collar tape resist lateral give and trigger medial redness within 4,000 steps.",
      summaryTakeaway:
        "Combine a broad square toe box, soft lambskin or stretch-knit upper, and an 8–15 mm micro/low block heel for zero-pinch hybrid commutes.",
    },
    transit_high: {
      toeBoxTitle: "True Broad Square or Anatomical Round Toe (Wide Fit)",
      sizeTip:
        "Prioritize true wide lasts over length-upsizing alone; excessive length shifts the shoe's flex groove ahead of your natural MTP joint.",
      heelDropTitle: "10–18 mm Cushioned Low Block Heel",
      outsoleNote:
        "Pairs moderate Achilles relief with multi-density forefoot cushioning and slip-resistant rubber/TPU lugs for wet transit stairs.",
      upperTitle: "High-Compliance Lambskin or Seamless Stretch Knit",
      upperNote:
        "Seamless foreparts eliminate stitch ridges over both the medial bunion and lateral fifth-toe tailor's bunionette.",
      summaryTakeaway:
        "For 8,000+ daily steps with a wide forefoot, eliminate inward toe taper entirely and pair seamless lambskin/knit uppers with a 10–18 mm low block heel.",
    },
  },
  bunion_neuroma: {
    desk_low: {
      toeBoxTitle: "Broad Square or Deep Anatomical Round Toe",
      sizeTip:
        "Avoid pointed tapers completely—lateral squeeze narrows the 3rd–4th intermetatarsal space and flares hallux valgus bursitis even while seated.",
      heelDropTitle: "6–10 mm Micro-Heel (Cap Heel Height at 15 mm)",
      outsoleNote:
        "Offsets 0–2 mm paper-flat heel-strike strain without steepening forefoot ramp angle, which would overload sensitive interdigital nerves.",
      upperTitle: "Seamless Stretch Knit or Butter-Soft Lambskin",
      upperNote:
        "Select high-cut vamps that fully envelop the 1st MTP joint rather than slicing across its widest bony apex.",
      summaryTakeaway:
        "Decompress the intermetatarsal web spaces with a parallel-wall square or anatomical round box, seamless stretch/lambskin vamp, and 6–10 mm micro-drop.",
    },
    hybrid_mid: {
      toeBoxTitle: "Parallel-Wall Square or Wide Anatomical Round Toe",
      sizeTip:
        "Confirm Wide (C/D) volume plus removable or dual-density cushioned footbeds that accommodate a slim metatarsal pad if needed.",
      heelDropTitle: "8–12 mm Micro-Block Heel + 5 mm Forefoot Cushion",
      outsoleNote:
        "Sweet-spot drop: relieves Achilles/plantar pull compared with 0–2 mm wafer flats while avoiding steep (over 25 mm) forefoot pressure spikes.",
      upperTitle: "Engineered Stretch Knit or Unlined Soft Lambskin",
      upperNote:
        "Never choose patent PU or glazed stiff calfskin; zero-stretch coatings concentrate shear directly over inflamed medial bursae.",
      summaryTakeaway:
        "Keep heel elevation in the 8–12 mm sweet spot with cushioned TPU outsoles and high-compliance lambskin or stretch knit to shield both bunions and neuromas.",
    },
    transit_high: {
      toeBoxTitle: "Maximum-Clearance Broad Square / Anatomical Last",
      sizeTip:
        "Fit to afternoon weight-bearing splay with a full 12 mm distal buffer; ensure zero lateral inward curve before the tip of the fifth toe.",
      heelDropTitle: "8–15 mm Stabilized Micro/Low Block + Rubber/TPU Sole",
      outsoleNote:
        "Attenuates concrete impact across 8,000+ steps without shifting excessive body weight onto the 2nd–4th metatarsal heads.",
      upperTitle: "Zero-Seam Stretch Knit or Supple Padded Lambskin",
      upperNote:
        "Prioritize soft stretch-bound toplines and breathable leather linings to prevent friction blisters during extended standing.",
      summaryTakeaway:
        "All-day transit with bunion or neuroma sensitivity requires a broad square/anatomical last, zero-seam lambskin or stretch knit, and an 8–15 mm cushioned block sole.",
    },
  },
};

export function WorkFlatsFitSelector() {
  const [forefootProfile, setForefootProfile] = useState<ForefootProfile>("wide_mild");
  const [dailySteps, setDailySteps] = useState<DailySteps>("hybrid_mid");

  const rec = FIT_MATRIX[forefootProfile][dailySteps];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          Interactive Work Flats Toe-Box, Heel-Drop &amp; Upper Selector
        </h2>
        <p className="text-xs text-slate-500">
          Match forefoot anatomy and daily hard-floor step volume to last geometry, heel pitch, and upper compliance.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="forefootProfile"
            className="block text-xs font-semibold text-slate-600 mb-1.5"
          >
            Forefoot Width / Bunion Profile
          </label>
          <select
            id="forefootProfile"
            value={forefootProfile}
            onChange={(e) => setForefootProfile(e.target.value as ForefootProfile)}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white text-slate-800"
          >
            <option value="narrow_medium">Narrow to Medium - No Bunions</option>
            <option value="wide_mild">Wide Forefoot or Mild Hallux Valgus</option>
            <option value="bunion_neuroma">
              Established Bunions or Morton&apos;s Neuroma Sensitivity
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="dailySteps"
            className="block text-xs font-semibold text-slate-600 mb-1.5"
          >
            Daily Walking Steps on Hard Floors
          </label>
          <select
            id="dailySteps"
            value={dailySteps}
            onChange={(e) => setDailySteps(e.target.value as DailySteps)}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white text-slate-800"
          >
            <option value="desk_low">Office Desk &lt;3,000 steps</option>
            <option value="hybrid_mid">Hybrid Commute 3,000-7,500 steps</option>
            <option value="transit_high">All-Day Standing &amp; Transit 8,000+ steps</option>
          </select>
        </div>
      </div>

      <div id="flatsResult" className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-rose-50/70 border border-rose-200 rounded-xl p-4 space-y-1.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-rose-900">
              1. Toe Box Geometry
            </p>
            <p className="font-extrabold text-slate-900">{rec.toeBoxTitle}</p>
            <p className="text-xs text-slate-600 leading-relaxed">{rec.sizeTip}</p>
          </div>

          <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-1.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-teal-900">
              2. Optimal Heel Drop
            </p>
            <p className="font-extrabold text-slate-900">{rec.heelDropTitle}</p>
            <p className="text-xs text-slate-600 leading-relaxed">{rec.outsoleNote}</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              3. Upper Material Priority
            </p>
            <p className="font-extrabold text-slate-900">{rec.upperTitle}</p>
            <p className="text-xs text-slate-600 leading-relaxed">{rec.upperNote}</p>
          </div>
        </div>

        <div className="bg-slate-900 text-slate-100 rounded-xl px-4 py-3 text-xs sm:text-sm leading-relaxed">
          <strong className="text-teal-300">Ergonomic Prescription Summary:</strong>{" "}
          {rec.summaryTakeaway}
        </div>
      </div>
    </div>
  );
}
