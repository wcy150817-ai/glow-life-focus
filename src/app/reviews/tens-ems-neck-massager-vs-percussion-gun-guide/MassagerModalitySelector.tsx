"use client";

import React, { useState } from "react";

type TargetZone = "neck_traps" | "quads_glutes" | "back_calves" | "travel_desk";
type TissueDepth = "sensitive" | "moderate" | "dense";

interface ModalityRecommendation {
  modality: string;
  amplitudeSpec: string;
  forceOrHzSpec: string;
  speedOrHeatSpec: string;
  rationale: string;
  exclusionNotice: string;
}

const RECOMMENDATIONS: Record<TargetZone, Record<TissueDepth, ModalityRecommendation>> = {
  neck_traps: {
    sensitive: {
      modality: "Wearable TENS/EMS + Constant Heat",
      amplitudeSpec: "0 mm mechanical stroke (non-percussive surface contact)",
      forceOrHzSpec: "50–120 Hz sensory TENS Gate-Control pulse band",
      speedOrHeatSpec: "104–109°F (40–43°C) constant thermotherapy",
      rationale:
        "Modulates superficial sensory pain signaling across stiff posterior neck and upper trapezius tissue while mild vasodilation eases postural tightness without mechanical impact or skull vibration.",
      exclusionNotice:
        "ANATOMICAL EXCLUSION: Never place TENS/EMS electrodes on the anterior neck (carotid sinus, carotid artery, or trachea), directly over C1–C7 spinous processes, across the cranium, or on anyone with an implanted pacemaker or ICD.",
    },
    moderate: {
      modality: "Shiatsu Kneading Roller (U-Shaped Cervical Collar)",
      amplitudeSpec: "Rotational node lift (no reciprocating percussive piston)",
      forceOrHzSpec: "Manual arm-strap tension control (self-regulated shear)",
      speedOrHeatSpec: "20–35 RPM bi-directional kneading + optional mild heat",
      rationale:
        "Dual-direction rotary nodes grip, lift, and mobilize tight levator scapulae and upper trapezius fibers laterally without transmitting high-frequency axial vibration into the cervical spine or inner ear.",
      exclusionNotice:
        "ANATOMICAL EXCLUSION: Position kneading nodes strictly on the fleshy bilateral muscles beside the spine—never press rigid rollers directly over the prominent C7 vertebra, suboccipital skull base, or front throat.",
    },
    dense: {
      modality: "Shiatsu Kneading Roller (Neck) + Low-Stroke Dampener (Outer Traps Only)",
      amplitudeSpec: "Shiatsu on neck; max 8–10 mm soft-foam stroke on outer mid-traps",
      forceOrHzSpec: "15–22 lbs light stall cap (never lean heavy-duty guns into neck)",
      speedOrHeatSpec: "1,200–1,800 PPM low speed with pneumatic cushion attachment",
      rationale:
        "Even dense athletic upper traps sit inches from delicate cervical structures; use a U-shaped shiatsu roller along the neck and restrict any cushioned low-amplitude percussion strictly to the thick lateral shoulder belly.",
      exclusionNotice:
        "ANATOMICAL EXCLUSION: Never apply a 12–16 mm percussive massage gun to the anterior neck (carotid artery dissection and baroreceptor reflex hazard), suboccipital triangle, clavicle, or cervical spinous processes.",
    },
  },
  quads_glutes: {
    sensitive: {
      modality: "Compact 8–10 mm Percussion Gun (Cushion Head) or TENS/EMS Pads",
      amplitudeSpec: "8–10 mm shallow reciprocating stroke",
      forceOrHzSpec: "15–25 lbs stall force (or 50–100 Hz sensory TENS)",
      speedOrHeatSpec: "1,400–1,800 PPM gentle warm-up cadence",
      rationale:
        "Shallow piston travel paired with a compressible air-cushion attachment stimulates cutaneous mechanoreceptors over tender post-exercise quads and hamstrings without bruising sensitive superficial fascia.",
      exclusionNotice:
        "ANATOMICAL EXCLUSION: Keep percussive heads off the patella (kneecap), greater trochanter hip bone, inguinal crease (femoral artery and nerve), popliteal space behind the knee, and acute muscle tears.",
    },
    moderate: {
      modality: "Mid-Stroke Brushless Percussion Gun (10–12 mm)",
      amplitudeSpec: "10–12 mm balanced deep-fascia stroke",
      forceOrHzSpec: "30–40 lbs brushless stall force",
      speedOrHeatSpec: "1,800–2,400 PPM (30–40 Hz) with large EVA foam ball",
      rationale:
        "Reaches mid-layer quadriceps, adductors, and hamstring bellies effectively while keeping handheld mass near 1.3–1.7 lbs so wrist posture stays neutral during 60–90 second passes per muscle group.",
      exclusionNotice:
        "ANATOMICAL EXCLUSION: Glide along muscle bellies only—avoid direct percussion over the sciatic notch, behind the knee (popliteal vessels/tibial nerve), iliac crest bone, varicose veins, or suspected blood clots.",
    },
    dense: {
      modality: "12-16mm High-Stall Percussion Gun",
      amplitudeSpec: "12–16 mm deep-tissue reciprocating stroke",
      forceOrHzSpec: "40–60+ lbs high-torque brushless stall force",
      speedOrHeatSpec: "2,000–3,200 PPM with high-density ball or flat head",
      rationale:
        "High-torque brushless motors sustain full 12–16 mm stroke depth when leaning body weight into thick gluteus maximus, vastus lateralis, and proximal hamstring fascia without stalling motor commutation.",
      exclusionNotice:
        "ANATOMICAL EXCLUSION: Do not wedge rigid bullet or fork tips into the deep piriformis/sciatic nerve pathway, femoral triangle, patellar tendon, sacroiliac joint bone, or suspected stress fractures.",
    },
  },
  back_calves: {
    sensitive: {
      modality: "Wearable TENS/EMS + Constant Heat (Lumbar Wrap)",
      amplitudeSpec: "0 mm non-percussive broad pad contact",
      forceOrHzSpec: "50–120 Hz sensory TENS + optional 2–10 Hz endorphin band",
      speedOrHeatSpec: "104–111°F constant infrared/resistive lumbar warmth",
      rationale:
        "Delivers wide-area cutaneous Gate-Control pain modulation across tight lower-back erector muscles without jarring tender lumbar facet joints or transmitting shock near the kidneys.",
      exclusionNotice:
        "ANATOMICAL EXCLUSION: Contraindicated with pacemakers/ICDs, pregnancy (lumbar or abdominal electrotherapy), and unexplained calf swelling, warmth, or redness (rule out deep vein thrombosis before any massage).",
    },
    moderate: {
      modality: "Shiatsu Kneading Roller (Lumbar Pillow) + 8–10 mm Calf Percussion",
      amplitudeSpec: "Rotary shiatsu for lower back; 8–10 mm stroke for calves",
      forceOrHzSpec: "20–30 lbs stall force on gastrocnemius/soleus muscle bellies",
      speedOrHeatSpec: "1,800–2,200 PPM flat/cushion head on calves; 25 RPM lumbar nodes",
      rationale:
        "Broad shiatsu lumbar cushions knead paraspinal stiffness safely against an office chair, while a light-to-mid percussion stroke flushes tight calf tissue after standing shifts or runs.",
      exclusionNotice:
        "ANATOMICAL EXCLUSION: Never strike L1–L5 lumbar spinous processes, the kidney flank zone (T12–L2 below the bottom ribs), the tibial shin bone, or directly onto a tender Achilles tendon insertion.",
    },
    dense: {
      modality: "12-16mm High-Stall Percussion Gun (Calves Only) + EMS Flush",
      amplitudeSpec: "12–14 mm stroke on thick calf bellies; avoid bony spine",
      forceOrHzSpec: "40–50 lbs brushless stall force + 2–10 Hz rhythmic EMS flush",
      speedOrHeatSpec: "1,800–2,400 PPM on calves; non-impact EMS contraction cycles",
      rationale:
        "Combines deep mechanical shear across dense gastrocnemius-soleus fascia with rhythmic low-frequency EMS skeletal pump cycles that assist post-training venous return without hammering lumbar joints.",
      exclusionNotice:
        "ANATOMICAL EXCLUSION: Keep high-amplitude percussion strictly off the kidney costovertebral angle, lumbar vertebrae, fibular head (common peroneal nerve on outer knee), and any acutely swollen calf.",
    },
  },
  travel_desk: {
    sensitive: {
      modality: "Wearable TENS/EMS + Constant Heat",
      amplitudeSpec: "0 mm ultra-compact folding collar (under 200 g)",
      forceOrHzSpec: "50–120 Hz sensory TENS pulse band (15+ intensity steps)",
      speedOrHeatSpec: "Under 35 dB whisper-silent operation + 104–109°F heat",
      rationale:
        "Slips into a laptop bag, runs virtually silent in shared offices or airplane cabins, and relieves keyboard-posture posterior neck stiffness hands-free during a 15-minute auto-timed cycle.",
      exclusionNotice:
        "ANATOMICAL EXCLUSION: Never wear TENS/EMS collars while driving, operating machinery, or sleeping; keep metal/gel pads strictly off the front throat and carotid sinus, and never use with cardiac implants.",
    },
    moderate: {
      modality: "Wearable TENS/EMS + Constant Heat (or Pocket 8–10 mm Mini Gun for Limbs)",
      amplitudeSpec: "0 mm neck collar + optional 8–10 mm USB-C pocket gun for legs/forearms",
      forceOrHzSpec: "50–100 Hz TENS/EMS collar · 15–25 lbs stall on pocket mini gun",
      speedOrHeatSpec: "Under 45 dB quiet brushless mini motor + USB-C carry-on battery",
      rationale:
        "Gives remote workers hands-free posterior neck comfort at the desk while reserving a sub-1 lb travel percussion gun strictly for calves, forearms, and hip flexors in hotel rooms.",
      exclusionNotice:
        "ANATOMICAL EXCLUSION: Pack lithium-ion devices in carry-on luggage only; never apply the pocket percussion gun to the anterior neck, cervical vertebrae, clavicle, or elbow ulnar nerve (funny bone) groove.",
    },
    dense: {
      modality: "Compact Shiatsu Kneading Roller + Travel 10–12 mm Brushless Gun",
      amplitudeSpec: "Rotational collar for traps; 10–12 mm compact gun for lower body",
      forceOrHzSpec: "30–35 lbs high-torque travel brushless stall force",
      speedOrHeatSpec: "1,800–2,800 PPM carry-on USB-C percussion + bi-directional shiatsu",
      rationale:
        "Upgraded high-torque travel guns deliver real 30+ lb stall resistance for dense glutes and quads after flights without crossing into unsafe cervical percussion.",
      exclusionNotice:
        "ANATOMICAL EXCLUSION: Never substitute a high-torque travel percussion gun onto the front or midline of the neck; keep percussive attachments away from bony joints, carotid vessels, and pacemakers.",
    },
  },
};

export function MassagerModalitySelector() {
  const [targetZone, setTargetZone] = useState<TargetZone>("neck_traps");
  const [tissueDepth, setTissueDepth] = useState<TissueDepth>("moderate");

  const rec = RECOMMENDATIONS[targetZone][tissueDepth];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-sm">
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          Interactive Massager Modality, Amplitude (mm) &amp; Pulse Hz Selector
        </h2>
        <p className="text-xs text-slate-500">
          Match body anatomy and tissue sensitivity to mechanical stroke depth, stall resistance, or bioelectrical frequency bands.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="targetZone" className="block text-xs font-semibold text-slate-600 mb-1">
            Target Body Zone &amp; Use Case
          </label>
          <select
            id="targetZone"
            value={targetZone}
            onChange={(e) => setTargetZone(e.target.value as TargetZone)}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white text-slate-800"
          >
            <option value="neck_traps">Cervical Neck &amp; Upper Traps</option>
            <option value="quads_glutes">Quads, Glutes &amp; Hamstrings</option>
            <option value="back_calves">Lower Back &amp; Calves</option>
            <option value="travel_desk">Traveling Desk Worker</option>
          </select>
        </div>

        <div>
          <label htmlFor="tissueDepth" className="block text-xs font-semibold text-slate-600 mb-1">
            Sensitivity &amp; Tissue Depth
          </label>
          <select
            id="tissueDepth"
            value={tissueDepth}
            onChange={(e) => setTissueDepth(e.target.value as TissueDepth)}
            className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-white text-slate-800"
          >
            <option value="sensitive">Sensitive Surface Relief</option>
            <option value="moderate">Moderate Post-Workout</option>
            <option value="dense">Dense Deep-Tissue Athletes</option>
          </select>
        </div>
      </div>

      <div id="massagerResult" className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 sm:p-5 space-y-3.5">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-teal-800">
            Recommended Primary Modality
          </p>
          <p className="text-base sm:text-lg font-black text-slate-900 mt-0.5">{rec.modality}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-white border border-teal-200/80 rounded-lg p-3">
            <p className="font-bold text-teal-900 uppercase tracking-wide">Amplitude / Contact</p>
            <p className="text-slate-800 font-semibold mt-1">{rec.amplitudeSpec}</p>
          </div>
          <div className="bg-white border border-teal-200/80 rounded-lg p-3">
            <p className="font-bold text-teal-900 uppercase tracking-wide">Stall Force / Pulse Band</p>
            <p className="text-slate-800 font-semibold mt-1">{rec.forceOrHzSpec}</p>
          </div>
          <div className="bg-white border border-teal-200/80 rounded-lg p-3">
            <p className="font-bold text-teal-900 uppercase tracking-wide">Cadence / Thermal Spec</p>
            <p className="text-slate-800 font-semibold mt-1">{rec.speedOrHeatSpec}</p>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">{rec.rationale}</p>

        <div className="bg-rose-50 border border-rose-200 rounded-lg p-3 text-xs text-rose-900 leading-relaxed font-medium">
          {rec.exclusionNotice}
        </div>
      </div>
    </div>
  );
}
