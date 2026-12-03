"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  BedDouble,
  BookOpen,
  Car,
  Coffee,
  Compass,
  Droplets,
  ExternalLink,
  FlaskConical,
  Footprints,
  KeyRound,
  Layers,
  LayoutGrid,
  Pill,
  Search,
  Shield,
  ShowerHead,
  Sparkles,
  Sprout,
  Sun,
  Watch,
  Wind,
  Zap,
} from "lucide-react";

export type CategoryKey =
  | "all"
  | "beauty-wellness"
  | "sleep-bedding"
  | "home-water-kitchen"
  | "style-outdoor"
  | "tech-auto";

interface GuideEntry {
  slug: string;
  category: Exclude<CategoryKey, "all">;
  sectionAnchor?: string;
  accentClass: string;
  badge: string;
  badgeBg: string;
  ribbon: string;
  iconKey: string;
  iconColor: string;
  title: string;
  summary: string;
  specs: string[];
  merchantHref: string;
  merchantLabel: string;
}

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  flask: FlaskConical,
  shower: ShowerHead,
  activity: Activity,
  pill: Pill,
  bed: BedDouble,
  layers: Layers,
  sparkles: Sparkles,
  compass: Compass,
  droplets: Droplets,
  wind: Wind,
  sprout: Sprout,
  coffee: Coffee,
  grid: LayoutGrid,
  sun: Sun,
  footprints: Footprints,
  watch: Watch,
  key: KeyRound,
  shield: Shield,
  zap: Zap,
  car: Car,
};

export const ALL_GUIDES: GuideEntry[] = [
  // 1. Beauty & Wellness (4)
  {
    slug: "daily-skincare-ingredient-checker",
    category: "beauty-wellness",
    sectionAnchor: "skincare-beauty",
    accentClass: "card-accent-beauty",
    badge: "Beauty & Formulation",
    badgeBg: "bg-rose-50 text-rose-700 border-rose-200",
    ribbon: "INTERACTIVE pH TOOL",
    iconKey: "flask",
    iconColor: "text-rose-600",
    title: "Daily Skincare Active Layering & pH Compatibility Checker",
    summary:
      "Check AM/PM scheduling across L-ascorbic acid (pH < 3.5 Duke parameters), glycolic/salicylic acids, niacinamide, copper peptides, and retinoids before stacking serums.",
    specs: ["Duke pH < 3.5 Vitamin C threshold", "6-active conflict & oxidation matrix", "Airless vs dropper packaging audit"],
    merchantHref: "https://app.partnermatic.com/track/175di_aUTf1T2oQj4nuqB0Xzc8WC06mTuiTENrNC_aad32L6Y7EZvSY",
    merchantLabel: "Shop Olive Young Global",
  },
  {
    slug: "kdf-55-vs-vitamin-c-shower-filter-hard-water-guide",
    category: "beauty-wellness",
    accentClass: "card-accent-beauty",
    badge: "Hair, Skin & Water",
    badgeBg: "bg-rose-50 text-rose-700 border-rose-200",
    ribbon: "NSF/ANSI 177 · GPG",
    iconKey: "shower",
    iconColor: "text-rose-600",
    title: "KDF-55 vs Vitamin C Shower Head Filters: Chlorine, Chloramine & Hard Water Guide",
    summary:
      "Match KDF-55 copper-zinc redox vs ascorbic acid cartridges to free chlorine or chloramine cities, and understand why compact inline filters cannot soften USGS GPG calcium.",
    specs: ["NSF/ANSI 177 free chlorine standard", "Chloramine Vitamin C neutralization", "Cartridge lifespan by daily showers"],
    merchantHref: "https://bbux.me/c9xzDEzw",
    merchantLabel: "Compare Aquasana Shower Filters",
  },
  {
    slug: "tens-ems-neck-massager-vs-percussion-gun-guide",
    category: "beauty-wellness",
    accentClass: "card-accent-beauty",
    badge: "Recovery & Ergonomics",
    badgeBg: "bg-rose-50 text-rose-700 border-rose-200",
    ribbon: "MM AMPLITUDE · STALL LBS",
    iconKey: "activity",
    iconColor: "text-rose-600",
    title: "TENS/EMS Neck Massager vs Percussive Massage Gun: Amplitude & Stall Force Selector",
    summary:
      "Compare 8–16 mm mechanical stroke amplitude and 15–60 lb stall force against electrical TENS/EMS pulse frequencies (Hz) and cervical safety zones.",
    specs: ["8–16 mm stroke depth breakdown", "TENS Gate Control vs EMS contraction", "Anterior neck safety exclusions"],
    merchantHref: "https://pboost.me/kdq3gL0",
    merchantLabel: "Explore SKG Neck Massagers",
  },
  {
    slug: "magnesium-glycinate-vs-citrate-elemental-dose-calculator",
    category: "beauty-wellness",
    accentClass: "card-accent-sleep",
    badge: "Nutritional Label Math",
    badgeBg: "bg-indigo-50 text-indigo-700 border-indigo-200",
    ribbon: "NIH ODS · ELEMENTAL %",
    iconKey: "pill",
    iconColor: "text-indigo-600",
    title: "Magnesium Glycinate vs Citrate vs Oxide: Elemental Yield % & Buffered Label Calculator",
    summary:
      "Spot buffered oxide blends hiding behind impossible 1-capsule glycinate claims using molar elemental percentages (~14.1% glycinate vs ~60.3% oxide) and NIH RDAs.",
    specs: ["14.1% vs 16.2% vs 60.3% elemental Mg", "Buffered single-capsule math detector", "Cost per 100 mg pure elemental Mg"],
    merchantHref: "https://pboost.me/odqd8FZ",
    merchantLabel: "View Farmhaven Magnesium",
  },

  // 2. Sleep & Bedding (5)
  {
    slug: "sleep-cycle-calculator-by-age",
    category: "sleep-bedding",
    sectionAnchor: "sleep-wellness",
    accentClass: "card-accent-sleep",
    badge: "Sleep Timing & REM",
    badgeBg: "bg-sky-50 text-sky-700 border-sky-200",
    ribbon: "AASM / NSF · 90-MIN CYCLES",
    iconKey: "sparkles",
    iconColor: "text-teal-600",
    title: "Sleep Cycle Calculator by Age: Optimal Bedtime, Wake-Up & Caffeine Cutoff",
    summary:
      "Calculate your exact age-calibrated bedtimes and wake-up alarms across 90-minute REM cycles, adjustable fall-asleep latency, and 5.5-hour caffeine half-life cutoff.",
    specs: ["Age-calibrated AASM/NSF hours (6–65+)", "Custom fall-asleep latency (5–45 min)", "5.5h caffeine cutoff & wind-down timeline"],
    merchantHref: "https://pboost.me/NdqkfwF4",
    merchantLabel: "Explore YNM Cooling Blankets",
  },
  {
    slug: "hybrid-vs-memory-foam-mattress-guide",
    category: "sleep-bedding",
    accentClass: "card-accent-sleep",
    badge: "Sleep & Ergonomics",
    badgeBg: "bg-indigo-50 text-indigo-700 border-indigo-200",
    ribbon: "COIL & PCF SELECTOR",
    iconKey: "bed",
    iconColor: "text-indigo-600",
    title: "Hybrid vs All-Foam Mattresses: Coil Gauge, PCF & Sleeper Fit",
    summary:
      "Match your body weight and primary sleep posture to exact steel coil gauges (12–15.5 ga) and memory foam densities (3.0–5.0+ PCF) so comfort layers resist premature sagging.",
    specs: ["12–15.5 steel wire gauge breakdown", "Memory foam PCF longevity tiers", "Side, back & stomach firmness map"],
    merchantHref: "https://app.partnermatic.com/track/1ebfKNisx834DbuEY3PNCtESuFnu_bR_a60Dih_aMWd5YklvuCPyAX2kMl3V_ahsK6eLXZOo6nqbrA1AIl2tY_aHDrteU94jpO68narT7YW_appw_c_c?url=https%3A%2F%2Fwww.casper.com",
    merchantLabel: "Compare Casper Mattresses",
  },
  {
    slug: "percale-vs-sateen-vs-bamboo-sheets-guide",
    category: "sleep-bedding",
    accentClass: "card-accent-bedding",
    badge: "Bedding & Textiles",
    badgeBg: "bg-sky-50 text-sky-700 border-sky-200",
    ribbon: "HOT-SLEEPER WEAVE GUIDE",
    iconKey: "layers",
    iconColor: "text-sky-600",
    title: "Percale vs Sateen vs Bamboo Sheets: Thread Count & GSM Guide",
    summary:
      "Why 250–350 single-ply percale sleeps cooler than 800-thread-count multi-ply sateen, plus an interactive bedroom temperature & weave selector.",
    specs: ["1-over-1 percale vs 4-over-1 sateen", "85–150+ GSM weight & airflow guide", "Multi-ply thread count inflation trap"],
    merchantHref: "https://app.partnermatic.com/track/547e_a4fesfVpw3_aUutzyu27BtHCr1kr4Dwpmye6IVaDT2rKbfaX5o",
    merchantLabel: "Explore Linens & Hutch",
  },
  {
    slug: "weighted-blanket-weight-chart-cooling-guide",
    category: "sleep-bedding",
    accentClass: "card-accent-sleep",
    badge: "Deep-Pressure Sleep",
    badgeBg: "bg-indigo-50 text-indigo-700 border-indigo-200",
    ribbon: "10% BODY-WEIGHT RULE",
    iconKey: "sparkles",
    iconColor: "text-indigo-600",
    title: "Weighted Blanket Weight Calculator (10% Rule): Glass Beads vs Hand-Knitted Cotton",
    summary:
      "Calculate your single-sleeper Deep Pressure Stimulation target weight (8%–12% heuristic) and compare open-knit organic cotton airflow against micro-glass bead grids.",
    specs: ["Individual lb vs King overhang rule", "Micro-glass beads vs plastic pellets", "Open-knit cooling yarn airflow"],
    merchantHref: "https://pboost.me/NdqkfwF4",
    merchantLabel: "Explore YNM Weighted Blankets",
  },
  {
    slug: "sleeping-pad-r-value-tent-denier-temperature-calculator",
    category: "sleep-bedding",
    accentClass: "card-accent-eyewear",
    badge: "Outdoor Sleep Systems",
    badgeBg: "bg-amber-50 text-amber-800 border-amber-200",
    ribbon: "ASTM F3340 R-VALUE",
    iconKey: "compass",
    iconColor: "text-amber-600",
    title: "ASTM F3340 Sleeping Pad R-Value & Ultralight Tent Denier Temperature Calculator",
    summary:
      "Match overnight ground temperatures to additive ASTM F3340 sleeping pad R-values (R-2.0 to R-5.5+) and compare 15D vs 20D Silnylon hydrostatic head ratings.",
    specs: ["ASTM F3340 seasonal R-value table", "Additive foam + air pad stacking", "15D/20D Silnylon vs PU hydrolysis"],
    merchantHref: "https://pboost.me/dNp2CZCd",
    merchantLabel: "Explore Naturehike Sleep Gear",
  },

  // 3. Home, Water & Kitchen (6)
  {
    slug: "water-filter-pitcher-vs-under-sink-ro",
    category: "home-water-kitchen",
    sectionAnchor: "home-living",
    accentClass: "card-accent-water",
    badge: "Home & Water Filtration",
    badgeBg: "bg-teal-50 text-teal-700 border-teal-200",
    ribbon: "5-YEAR TCO CALCULATOR",
    iconKey: "droplets",
    iconColor: "text-teal-600",
    title: "Water Filter Pitcher vs Under-Sink Carbon vs Reverse Osmosis",
    summary:
      "Model 5-year replacement cartridge costs by daily household gallons and decode NSF/ANSI 42, 53, 58, and 401 contaminant reduction claims.",
    specs: ["NSF/ANSI 42, 53, 58 & 401 decoded", "Per-gallon 5-year refill cost math", "Lead, PFAS & TDS media comparison"],
    merchantHref: "https://bbux.me/c9xzDEzw",
    merchantLabel: "View Aquasana Systems",
  },
  {
    slug: "hepa-air-purifier-cadr-room-size-calculator",
    category: "home-water-kitchen",
    accentClass: "card-accent-water",
    badge: "Indoor Air Quality",
    badgeBg: "bg-teal-50 text-teal-700 border-teal-200",
    ribbon: "AHAM AC-1 · CADR & ACH",
    iconKey: "wind",
    iconColor: "text-teal-600",
    title: "True HEPA vs H13 Air Purifiers: AHAM 2/3 Rule, CADR & Room-Size ACH Calculator",
    summary:
      "Calculate required Smoke CADR (CFM) for 8-to-12-foot ceilings across allergy (4.8 ACH) and wildfire smoke (6+ ACH) targets, and decode US DOE True HEPA vs EN 1822 H13.",
    specs: ["AHAM 2/3 & wildfire 100% sizing", "True HEPA 0.3µm vs H13 MPPS", "Ceiling height volume multiplier"],
    merchantHref: "https://pboost.me/w1FHyDG3",
    merchantLabel: "Compare LEVOIT Air Purifiers",
  },
  {
    slug: "electric-tankless-bidet-seat-vs-attachment-guide",
    category: "home-water-kitchen",
    accentClass: "card-accent-water",
    badge: "Bathroom Upgrades",
    badgeBg: "bg-teal-50 text-teal-700 border-teal-200",
    ribbon: "TANKLESS CERAMIC · FIT",
    iconKey: "droplets",
    iconColor: "text-teal-600",
    title: "Tankless Electric Bidet Seat vs Non-Electric Attachment: Bowl Geometry & 5-Yr Savings",
    summary:
      "Verify 18.5-in elongated vs 16.5-in round porcelain fitment and 5.5-in bolt spread, compare instant ceramic vs hybrid tank heaters, and model 5-year paper savings.",
    specs: ["18.5\" elongated vs 16.5\" round fit", "Instant ceramic vs tank heater draw", "GFCI outlet & T-valve checklist"],
    merchantHref: "https://pboost.me/udqivCz",
    merchantLabel: "Explore DeerValley Bidets",
  },
  {
    slug: "indoor-hydroponic-garden-ppfd-electricity-calculator",
    category: "home-water-kitchen",
    accentClass: "card-accent-water",
    badge: "Countertop Hydroponics",
    badgeBg: "bg-teal-50 text-teal-700 border-teal-200",
    ribbon: "PPFD · DLI · kWh COST",
    iconKey: "sprout",
    iconColor: "text-teal-600",
    title: "Countertop Hydroponic Herb Gardens: LED Wattage, PPFD Spectrum & Monthly kWh Calculator",
    summary:
      "Compute monthly electricity bills by LED wall wattage and photoperiod hours, and match PPFD, DLI, EC (mS/cm), and pH ranges for basil, lettuce, and dwarf tomatoes.",
    specs: ["PPFD to DLI mol/m²/day formula", "Lettuce & basil EC / pH windows", "Monthly kWh cost by local utility rate"],
    merchantHref: "https://pboost.me/WdqKgIc",
    merchantLabel: "Explore LetPot Hydroponics",
  },
  {
    slug: "loose-leaf-vs-tea-bags-water-temp-caffeine-calculator",
    category: "home-water-kitchen",
    accentClass: "card-accent-water",
    badge: "Kitchen & Beverage Craft",
    badgeBg: "bg-teal-50 text-teal-700 border-teal-200",
    ribbon: "L-THEANINE · STEEP TEMP",
    iconKey: "coffee",
    iconColor: "text-teal-600",
    title: "Loose-Leaf Tea vs Fannings Tea Bags: Water Temperature, Oxidation & L-Theanine Calculator",
    summary:
      "Dial in exact Celsius/Fahrenheit water temperatures (70°C green to 100°C black) and Gongfu vs Western ratios to extract savory L-theanine without bitter catechin scald.",
    specs: ["70–100°C oxidation temp matrix", "Whole-leaf re-steep cost per cup", "L-theanine vs caffeine kinetics"],
    merchantHref: "https://pboost.me/kcOxdxE",
    merchantLabel: "Shop iTeaworld Loose-Leaf",
  },
  {
    slug: "kitchen-drawer-divider-spice-jar-organizer-sizing-calculator",
    category: "home-water-kitchen",
    accentClass: "card-accent-bedding",
    badge: "Cabinetry & Storage",
    badgeBg: "bg-sky-50 text-sky-700 border-sky-200",
    ribbon: "21\" DEPTH · 4-OZ JARS",
    iconKey: "grid",
    iconColor: "text-sky-600",
    title: "Kitchen Drawer Dividers & Spice Organizers: Interior Clearance & Jar Capacity Calculator",
    summary:
      "Calculate exact 4 oz glass spice jar counts and slanted vs upright height clearance inside standard 21–22 inch US base cabinet drawers across Moso bamboo and cast acrylic.",
    specs: ["2.5\"–4.5\" shallow drawer clearance", "4-oz jar column x row fitment math", "Spring-loaded Moso bamboo vs PMMA"],
    merchantHref: "https://bbux.me/h9xBtoDac",
    merchantLabel: "Explore SpaceAid Organizers",
  },

  // 4. Style, Eyewear & Outdoor (4)
  {
    slug: "polarized-vs-non-polarized-sunglasses-guide",
    category: "style-outdoor",
    sectionAnchor: "style-eyewear",
    accentClass: "card-accent-eyewear",
    badge: "Eyewear & Outdoor Gear",
    badgeBg: "bg-amber-50 text-amber-800 border-amber-200",
    ribbon: "VLT% & LENS SELECTOR",
    iconKey: "sun",
    iconColor: "text-amber-600",
    title: "Polarized vs Non-Polarized Sunglasses: VLT%, Tint & Warranty Guide",
    summary:
      "When glare-cutting polarization helps on water and highways—and when pilots, skiers, and LCD instrument readers need non-polarized crystal or nylon optics.",
    specs: ["8%–25% VLT tint conditions table", "Crystal glass vs polycarbonate vs nylon", "Ray-Ban & Revo 24-month warranty specs"],
    merchantHref: "https://bbux.me/c9xCK5Aw",
    merchantLabel: "Explore Revo Polarized Optics",
  },
  {
    slug: "upf-50-sun-shirt-vs-spf-sunscreen-uv-guide",
    category: "style-outdoor",
    accentClass: "card-accent-eyewear",
    badge: "Sun Safety & Apparel",
    badgeBg: "bg-amber-50 text-amber-800 border-amber-200",
    ribbon: "AATCC 183 · 2 MG/CM²",
    iconKey: "sun",
    iconColor: "text-amber-600",
    title: "UPF 50+ Sun Clothing vs SPF 50 Sunscreen: UV Transmission & Reapplication Cost Calculator",
    summary:
      "Compare AATCC 183 UPF 50+ textiles (<=2% UVA+UVB transmission) against FDA 2 mg/cm² (1 oz shot-glass) sunscreen dosing rules and 3-year outdoor bottle expenses.",
    specs: ["AATCC 183 UVA+UVB 98% block", "FDA 2 mg/cm² under-dosing math", "3-year lotion vs UPF shirt TCO"],
    merchantHref: "https://pboost.me/IcOI1xD",
    merchantLabel: "Shop Baleaf UPF 50+ Apparel",
  },
  {
    slug: "pointed-vs-square-vs-almond-toe-work-flats-guide",
    category: "style-outdoor",
    accentClass: "card-accent-beauty",
    badge: "Commuter Footwear",
    badgeBg: "bg-rose-50 text-rose-700 border-rose-200",
    ribbon: "MTP WIDTH · 6–10MM DROP",
    iconKey: "footprints",
    iconColor: "text-rose-600",
    title: "Pointed vs Square vs Almond-Toe Work Flats: Bunion Clearance & Heel-Drop Selector",
    summary:
      "Evaluate metatarsophalangeal (MTP) toe-box taper, hallux valgus pressure, lambskin vs patent compliance, and why 6–10 mm micro-heels beat rigid 0 mm soles on concrete.",
    specs: ["Square vs almond vs pointed MTP fit", "6–10 mm micro-heel vs zero-drop", "Lambskin & knit upper compliance"],
    merchantHref: "https://pboost.me/ldq4J7ID",
    merchantLabel: "Explore C.Paravano Work Flats",
  },
  {
    slug: "dual-band-gps-amoled-vs-mip-outdoor-smartwatch-guide",
    category: "style-outdoor",
    accentClass: "card-accent-eyewear",
    badge: "Outdoor Wearables",
    badgeBg: "bg-amber-50 text-amber-800 border-amber-200",
    ribbon: "L1+L5 GPS · ISO 22810",
    iconKey: "watch",
    iconColor: "text-amber-600",
    title: "AMOLED vs Transflective MIP Outdoor Smartwatches: Dual-Band L1+L5 GPS & Battery Estimator",
    summary:
      "Estimate real days between charges across gesture AMOLED, Always-On Display, and sunlight-reflective MIP screens, plus ISO 22810 5 ATM vs 10 ATM and MIL-STD-810H specs.",
    specs: ["L1+L5 dual-band multipath accuracy", "AMOLED AOD vs MIP battery curve", "ISO 22810 5 ATM vs 10 ATM limits"],
    merchantHref: "https://pboost.me/IcOq8yC",
    merchantLabel: "Compare KOSPET Rugged Watches",
  },

  // 5. Everyday Tech & Auto (4)
  {
    slug: "family-password-manager-comparison",
    category: "tech-auto",
    sectionAnchor: "digital-essentials",
    accentClass: "card-accent-security",
    badge: "Household Digital Safety",
    badgeBg: "bg-violet-50 text-violet-700 border-violet-200",
    ribbon: "5-SEAT FAMILY VAULTS",
    iconKey: "key",
    iconColor: "text-violet-600",
    title: "Family Password Manager Comparison: Shared Vaults & Passkeys",
    summary:
      "Compare zero-knowledge encryption models (AES-256-GCM Secret Key vs XChaCha20), emergency family recovery kits, and 5-year household seat pricing.",
    specs: ["Zero-knowledge Secret Key vs Argon2id", "Guest Wi-Fi & tax vault sharing", "Emergency lockout recovery workflows"],
    merchantHref: "https://bbux.me/P9xAzh5at",
    merchantLabel: "Compare 1Password Plans",
  },
  {
    slug: "wireguard-vs-openvpn-router-travel-vpn-guide",
    category: "tech-auto",
    accentClass: "card-accent-security",
    badge: "Router & Travel Privacy",
    badgeBg: "bg-violet-50 text-violet-700 border-violet-200",
    ribbon: "CHACHA20 · MTU 1420",
    iconKey: "shield",
    iconColor: "text-violet-600",
    title: "WireGuard vs OpenVPN for Home Routers & Hotel Wi-Fi: Throughput & Multi-Device Calculator",
    summary:
      "See why in-kernel ChaCha20-Poly1305 WireGuard outruns user-space AES-256-GCM OpenVPN by 5–10x on consumer ARM routers, and calculate per-device household costs.",
    specs: ["In-kernel WireGuard vs user-space CPU", "48-byte MTU 1420 packet efficiency", "Multi-device vs unlimited-seat math"],
    merchantHref: "https://bbux.me/Q9xBX2aE",
    merchantLabel: "Compare NordVPN Plans",
  },
  {
    slug: "usb-c-pd-gan-charger-power-bank-watt-hour-calculator",
    category: "tech-auto",
    accentClass: "card-accent-security",
    badge: "Carry-On Power & GaN",
    badgeBg: "bg-violet-50 text-violet-700 border-violet-200",
    ribbon: "FAA 100Wh · PD 3.1 EPR",
    iconKey: "zap",
    iconColor: "text-violet-600",
    title: "GaN USB-C PD Chargers & Airline-Safe Power Banks: FAA 100Wh & Usable Capacity Calculator",
    summary:
      "Convert mAh ratings to exact FAA/TSA carry-on Watt-hours (Wh = mAh x 3.7V / 1000), factor in ~78% DC-to-DC boost efficiency, and match 100W PD 3.0 vs 240W EPR cables.",
    specs: ["FAA <=100 Wh vs 160 Wh rules", "75%–82% usable Wh conversion math", "USB-PD 3.0 100W vs PD 3.1 240W EPR"],
    merchantHref: "https://pboost.me/bflgtZy6",
    merchantLabel: "Compare Anker GaN & Power",
  },
  {
    slug: "portable-tire-inflator-jump-starter-psi-cranking-calculator",
    category: "tech-auto",
    accentClass: "card-accent-security",
    badge: "Automotive Preparedness",
    badgeBg: "bg-violet-50 text-violet-700 border-violet-200",
    ribbon: "LPM/CFM · CRANKING AMPS",
    iconKey: "car",
    iconColor: "text-violet-600",
    title: "Portable Tire Inflators & Lithium Jump Starters: Duty Cycle, LPM & Cranking Amps Calculator",
    summary:
      "Separate '4,000A Peak' marketing spikes from sustained 3–5s cranking amps across gas vs turbo-diesel engines, and size inflator LPM/CFM airflow without thermal shutoff.",
    specs: ["Sustained cranking vs Peak Amps", "Gas vs high-compression diesel sizing", "5–10 min thermal duty-cycle limits"],
    merchantHref: "https://pboost.me/FdqDh7Gg",
    merchantLabel: "Compare Fanttik Auto Gear",
  },
];

const CATEGORY_TABS: { key: CategoryKey; label: string; count: number }[] = [
  { key: "all", label: "All Guides & Tools", count: ALL_GUIDES.length },
  { key: "beauty-wellness", label: "Beauty & Wellness", count: 4 },
  { key: "sleep-bedding", label: "Sleep & Bedding", count: 4 },
  { key: "home-water-kitchen", label: "Home, Water & Kitchen", count: 6 },
  { key: "style-outdoor", label: "Style, Eyewear & Outdoor", count: 4 },
  { key: "tech-auto", label: "Everyday Tech & Auto", count: 4 },
];

export function HomeDirectoryClient() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [query, setQuery] = useState("");

  const trimmed = query.trim().toLowerCase();
  const visibleGuides = ALL_GUIDES.filter((g) => {
    const matchCat = activeCategory === "all" || g.category === activeCategory;
    if (!matchCat) return false;
    if (!trimmed) return true;
    const hay = `${g.title} ${g.badge} ${g.summary} ${g.specs.join(" ")}`.toLowerCase();
    return hay.includes(trimmed);
  });

  return (
    <div className="space-y-6">
      {/* Category Filter Pills + Instant Keyword Filter */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Guide Categories">
          {CATEGORY_TABS.map((tab) => {
            const active = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 cursor-pointer ${
                  active
                    ? "bg-slate-900 text-teal-300 shadow-xs"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                    active ? "bg-teal-500/20 text-teal-200" : "bg-white text-slate-600"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 border-t border-slate-100">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="guideSearch"
              type="search"
              aria-label="Filter buying guides by standard, spec, or product"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white"
            />
            {!query && (
              <span className="pointer-events-none absolute left-9 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                Filter 22 guides (e.g. HEPA, NSF, pH, 100Wh, R-Value, Magnesium)...
              </span>
            )}
          </div>
          <p className="text-xs font-semibold text-slate-500">
            Showing <strong className="text-slate-900">{visibleGuides.length}</strong> of {ALL_GUIDES.length} interactive guides
          </p>
        </div>
      </div>

      {/* Guide Cards Grid */}
      <div id="guideGridResult" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleGuides.map((g) => {
          const Icon = ICONS[g.iconKey] || Sparkles;
          const reviewHref = `/reviews/${g.slug}`;
          return (
            <article
              key={g.slug}
              id={g.sectionAnchor}
              className={`${g.accentClass} bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-6`}
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg border ${g.badgeBg}`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${g.iconColor}`} />
                    {g.badge}
                  </span>
                  <span className="text-[11px] font-extrabold tracking-wider uppercase bg-slate-900 text-teal-300 px-2.5 py-1 rounded-md">
                    {g.ribbon}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
                  <Link href={reviewHref} className="hover:text-teal-700 transition-colors">
                    {g.title}
                  </Link>
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">{g.summary}</p>

                <ul className="space-y-1.5 pt-1">
                  {g.specs.map((sp) => (
                    <li key={sp} className="text-xs font-medium text-slate-700 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-600 shrink-0" />
                      {sp}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                <a
                  href={g.merchantHref}
                  target="_blank"
                  rel="sponsored noopener nofollow"
                  referrerPolicy="unsafe-url"
                  data-qa="color: #ffffff !important"
                  style={{ background: "#0d9488", color: "#ffffff" }}
                  className="cta-glow inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold hover:opacity-95 transition flex-1 min-w-[170px]"
                >
                  <span>{g.merchantLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <Link
                  href={reviewHref}
                  className="inline-flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition flex-1 min-w-[165px]"
                >
                  <BookOpen className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  <span>Read In-Depth Guide</span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
