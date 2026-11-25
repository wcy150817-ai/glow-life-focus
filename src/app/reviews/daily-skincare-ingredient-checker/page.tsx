import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  FlaskConical,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SkincareRoutineBuilder } from "./SkincareRoutineBuilder";

export const metadata: Metadata = {
  title: "Skincare Active Layering & pH Compatibility Guide (2026)",
  description:
    "Check which skincare actives (Retinol, Vitamin C, Glycolic Acid, Niacinamide, Peptides) layer safely by pH. Use our free AM/PM routine compatibility tool.",
  alternates: {
    canonical: "https://www.glowlifefocus.com/reviews/daily-skincare-ingredient-checker",
  },
};

const skincareSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Daily Skincare Active Layering & pH Compatibility Guide (2026)",
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    author: { "@type": "Organization", name: "GlowLifeFocus Editorial Research" },
    publisher: { "@type": "Organization", name: "GlowLifeFocus" },
    mainEntityOfPage: "https://www.glowlifefocus.com/reviews/daily-skincare-ingredient-checker",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Skincare Active pH & Layering Compatibility Checker",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Why does pure L-ascorbic acid require a formulation pH below 3.5?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "According to foundational percutaneous absorption research by Dr. Sheldon Pinnell and colleagues (2001), L-ascorbic acid has a pKa near 4.17 and must remain uncharged (protonated) at a pH below 3.5 to cross the lipid-rich stratum corneum efficiently.",
        },
      },
      {
        "@type": "Question",
        name: "Can niacinamide and Vitamin C be used in the same morning routine?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "In modern room-temperature skincare routines, sequential layering of a low-pH Vitamin C serum followed 60 seconds later by a 4% to 5% niacinamide moisturizer rarely causes chemical hydrolysis into nicotinic acid, though reactive skin types can still separate them if transient flushing occurs.",
        },
      },
      {
        "@type": "Question",
        name: "Why should benzoyl peroxide and standard retinol be separated?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Benzoyl peroxide is a strong oxidizing agent that can degrade unencapsulated retinol on contact while compounding dryness and peeling. Dermatological protocols commonly place benzoyl peroxide washes or spot treatments in the morning and retinoids at night.",
        },
      },
      {
        "@type": "Question",
        name: "How many nights per week should glycolic or salicylic acid be alternated with retinol?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Skin-cycling schedules typically reserve 1 to 2 evenings per week for an AHA or BHA exfoliant, 2 to 3 separate evenings for a retinoid, and 2 barrier-recovery nights using ceramides, squalane, and panthenol without low-pH acids.",
        },
      },
    ],
  },
];

export default function SkincareCheckerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-slate-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(skincareSchema) }}
      />

      {/* Breadcrumb + Disclosure Ribbon */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Link href="/" className="hover:text-teal-700 font-medium">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Skincare Active pH Compatibility Guide</span>
        </div>
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="w-3.5 h-3.5" /> Last updated: November 25, 2026
        </span>
      </nav>

      <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-600 leading-relaxed">
        <strong>FTC Affiliate &amp; Informational Disclosure:</strong> GlowLifeFocus earns commissions from qualifying purchases through sponsored merchant links on this page at zero additional cost to you. Analysis below summarizes published cosmetic formulation literature (including Pinnell pH parameters) rather than clinical advice; consult a board-certified dermatologist for prescription care.
      </div>

      {/* Hero Verdict Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 card-accent-beauty">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200">
            <FlaskConical className="w-3.5 h-3.5" /> Beauty &amp; Formulation Chemistry
          </span>
          <span className="text-xs font-extrabold uppercase tracking-wider bg-slate-900 text-teal-300 px-2.5 py-1 rounded-md">
            Duke pH &lt; 3.5 Reference
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
          Daily Skincare Active Layering &amp; pH Compatibility Guide: What Mixes Safely vs What Cancels Out
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Compromised moisture barriers—stinging when applying plain moisturizer, persistent tightness, and flaking around the nose or mouth—rarely happen because a single serum is defective. In most routines, irritation stems from stacking low-pH free acids (such as 15% L-ascorbic acid at pH 3.0 or 7% glycolic acid at pH 3.6) directly alongside evening retinoids, benzoyl peroxide oxidizers, or fragile copper peptides. Understanding three variables—<strong>formulation pH</strong>, <strong>oxidation sensitivity</strong>, and <strong>concentration ceilings</strong>—lets you build a two-step morning and evening schedule without wasting expensive bottles.
        </p>

        <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-teal-900">Quick Formulation Takeaway</p>
          <p className="text-sm text-slate-800 leading-relaxed">
            Anchor your morning routine around <strong>antioxidant protection + broad-spectrum SPF 30–50</strong> (Vitamin C or niacinamide under sunscreen), and split evening treatments across alternating nights: <strong>retinoid nights</strong>, <strong>exfoliating acid nights (1–2x weekly)</strong>, and <strong>barrier-lipid recovery nights</strong>.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://app.partnermatic.com/track/175di_aUTf1T2oQj4nuqB0Xzc8WC06mTuiTENrNC_aad32L6Y7EZvSY"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0d9488", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-95 transition"
          >
            <span>Compare K-Beauty Serums &amp; SPF at Olive Young Global</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://bbux.me/R9xBaT4M2"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#0f172a", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Explore Luxury Body &amp; Hand Care at Molton Brown US</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Interactive Tool */}
      <SkincareRoutineBuilder />

      {/* Pros & Cons of Multi-Active Layering */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-emerald-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" /> When Structured Layering Works Best
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li><strong>Synergistic photoprotection:</strong> Pairing 10%–20% L-ascorbic acid with Vitamin E (alpha-tocopherol) and ferulic acid under morning sunscreen stabilizes free-radical defense against UV exposure.</li>
            <li><strong>Retinoid buffering with niacinamide:</strong> Applying a pH-neutral 4%–5% niacinamide + ceramide lotion before or after evening retinol supports ceramide synthesis and reduces flaking during acclimation.</li>
            <li><strong>Targeted weekly pacing:</strong> Separating AHA/BHA chemical exfoliation onto dedicated evenings clears stratum corneum buildup without over-stripping retinoid-treated skin.</li>
            <li><strong>Lower cost per milliliter:</strong> Using two well-formulated single-active serums prevents buying redundant multi-step kits that overlap the exact same exfoliants.</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-rose-200 p-6 space-y-3 shadow-xs">
          <h2 className="text-base font-black text-rose-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" /> Common Formulation &amp; Packaging Pitfalls
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li><strong>Clear glass dropper oxidation:</strong> Water-based L-ascorbic acid exposed daily to air and bathroom light oxidizes into orange dehydroascorbic acid within weeks, losing antioxidant potency.</li>
            <li><strong>High-pH &ldquo;acid&rdquo; washes that barely exfoliate:</strong> Glycolic acid formulas buffered above pH 4.5 convert most of their acid into inactive glycolate salt, delivering mild hydration rather than true keratolytics.</li>
            <li><strong>Over-20% concentration marketing:</strong> Per Pinnell&apos;s absorption curve, L-ascorbic acid tissue uptake plateaus at 20%; 25%–30% serums increase stinging without higher dermal delivery.</li>
            <li><strong>Same-night BPO + retinol cancellation:</strong> Unencapsulated retinol layered directly over benzoyl peroxide risks oxidative degradation before overnight cellular uptake occurs.</li>
          </ul>
        </div>
      </section>

      {/* Section 1: Biochemical pH Rules */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-teal-600" /> Why Formulation pH Dictates Skincare Penetration &amp; Stability
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Healthy adult facial skin maintains a slightly acidic surface mantle—typically around pH 4.7 to 5.5—that supports barrier enzymes and commensal microflora. Cosmetic chemists formulate active serums either close to that physiological range or deliberately lower when an acid molecule must remain uncharged to cross the lipid-rich outer stratum corneum.
        </p>

        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            1. The Pinnell &ldquo;Duke Parameters&rdquo; for L-Ascorbic Acid (pH &lt; 3.5, 10%–20%)
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Pure Vitamin C (L-ascorbic acid) is a water-soluble weak acid with a dissociation constant (pKa) of approximately 4.17. In landmark percutaneous absorption experiments published in 2001 by Dr. Sheldon Pinnell and colleagues, topical L-ascorbic acid penetrated skin efficiently only when formulated at a <strong>pH below 3.5</strong>—where the molecule remains largely protonated (uncharged). Once formulation pH rises above 4.0, most L-ascorbic acid ionizes and struggles to traverse the lipophilic barrier. The same study demonstrated that tissue levels rise from 5% up to <strong>20% concentration</strong> and then plateau, explaining why reputable clinical serums cluster at 10%, 15%, or 20% rather than chasing 30% label claims. Shoppers with rosacea-prone or reactive skin who cannot tolerate pH 3.0 formulas often choose lipid-soluble derivatives such as tetrahexyldecyl (THD) ascorbate or 3-O-ethyl ascorbic acid, which remain stable at pH 5.0–6.0.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            2. Free Acid Value in Glycolic, Lactic &amp; Salicylic Exfoliants (pH 3.2–4.0)
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Alpha hydroxy acids (glycolic acid, pKa ~3.83; lactic acid, pKa ~3.86) loosen corneocyte cohesion only through the fraction of <em>free un-ionized acid</em> present in solution. A 10% glycolic toner formulated at pH 3.6 delivers roughly half its concentration as active free acid, whereas a 10% toner neutralized with sodium hydroxide to pH 4.8 delivers barely a tenth as free acid. Because low-pH exfoliants temporarily lower surface pH and thin compact dead cell layers, applying a potent retinoid or copper peptide serum immediately afterward compounds stinging and barrier disruption.
          </p>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            3. Neutral-Buffered Actives: Niacinamide, Peptides &amp; Retinoids (pH 5.0–6.5)
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Unlike pure Vitamin C or glycolic peels, niacinamide (Vitamin B3), multi-peptide complexes, and retinol emulsions are engineered around pH 5.0 to 6.5. Older internet charts claimed niacinamide and Vitamin C could never touch because acid converts niacinamide into flushing-inducing nicotinic acid. Cosmetic chemists note that significant hydrolysis requires prolonged high heat and strong acid inside a single unbuffered bottle—not 60 seconds on facial skin—though individuals sensitive to vasodilation can still keep Vitamin C in the morning and niacinamide alongside evening retinol.
          </p>
        </div>
      </section>

      {/* Inline Light-Bar CTA */}
      <a
        href="https://app.partnermatic.com/track/175di_aUTf1T2oQj4nuqB0Xzc8WC06mTuiTENrNC_aad32L6Y7EZvSY"
        target="_blank"
        rel="sponsored noopener nofollow"
        referrerPolicy="unsafe-url"
        data-qa="color: #134e4a !important"
        style={{ background: "#f0fdfa", border: "1px solid #99f6e4", color: "#134e4a" }}
        className="flex items-center justify-between gap-3 p-4 sm:p-5 rounded-2xl hover:bg-teal-100/70 transition group"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-teal-600 shrink-0" />
          <div>
            <p className="text-sm font-extrabold text-teal-950">
              Looking for gentle pH-balanced K-Beauty sunscreens, centella ampoules &amp; barrier creams?
            </p>
            <p className="text-xs text-teal-800/80">
              Check full INCI ingredient lists and multi-pack value sets on Olive Young Global
            </p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-teal-700 shrink-0 group-hover:translate-x-1 transition-transform" />
      </a>

      {/* Section 2: pH & Pairing Specification Table */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          Active Ingredient pH Matrix &amp; Same-Session Pairing Rules
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Use this reference matrix to verify typical formulation pH windows, optimal time of day, packaging stability requirements, and same-session conflicts across six major over-the-counter cosmetic active classes.
        </p>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Active Class</th>
                <th className="p-3.5">Formulation pH</th>
                <th className="p-3.5">Effective Range</th>
                <th className="p-3.5">Ideal Slot</th>
                <th className="p-3.5">Same-Session Conflict</th>
                <th className="p-3.5">Preferred Packaging</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">L-Ascorbic Acid (Pure Vit C)</td>
                <td className="p-3.5">pH 2.5 – 3.5</td>
                <td className="p-3.5">10% – 20%</td>
                <td className="p-3.5">Morning (under SPF)</td>
                <td className="p-3.5">Benzoyl peroxide, copper peptides, evening retinoids</td>
                <td className="p-3.5">Opaque airless pump</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Glycolic / Lactic Acid (AHA)</td>
                <td className="p-3.5">pH 3.4 – 4.0</td>
                <td className="p-3.5">5% – 10% leave-on</td>
                <td className="p-3.5">Evening (1–2x/wk)</td>
                <td className="p-3.5">Retinol, retinaldehyde, BHA peels, copper peptides</td>
                <td className="p-3.5">UV-shielded bottle</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Salicylic Acid (BHA)</td>
                <td className="p-3.5">pH 3.2 – 4.0</td>
                <td className="p-3.5">0.5% – 2.0%</td>
                <td className="p-3.5">AM or alternate PM</td>
                <td className="p-3.5">Stacking with high-strength AHAs or unbuffered retinoids</td>
                <td className="p-3.5">Tightly sealed nozzle</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Niacinamide (Vitamin B3)</td>
                <td className="p-3.5">pH 5.0 – 7.0</td>
                <td className="p-3.5">2% – 5% optimal</td>
                <td className="p-3.5">AM &amp; PM universal</td>
                <td className="p-3.5">Minimal; &gt;10% serums may sting compromised barriers</td>
                <td className="p-3.5">Pump or dropper</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Retinol / Retinaldehyde</td>
                <td className="p-3.5">pH 5.0 – 6.0</td>
                <td className="p-3.5">0.1% – 1.0% retinol</td>
                <td className="p-3.5">Evening only</td>
                <td className="p-3.5">Unencapsulated benzoyl peroxide, AHA/BHA acid nights</td>
                <td className="p-3.5">Aluminum tube / airless</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Copper / Signal Peptides</td>
                <td className="p-3.5">pH 5.5 – 6.5</td>
                <td className="p-3.5">1% – 3% complex</td>
                <td className="p-3.5">AM or recovery PM</td>
                <td className="p-3.5">Direct low-pH L-ascorbic acid or glycolic acid layers</td>
                <td className="p-3.5">Opaque pump bottle</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: 4-Night Skin Cycling & Cost-Per-mL Guide */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          4-Night Evening Rotation &amp; Bottle Packaging Buyer Checklist
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Instead of applying four active treatments every single night, structured 4-night skin cycling alternates active stimulation with lipid barrier replenishment. Every morning stays consistent—gentle low-pH cleanser, antioxidant serum, moisturizer if needed, and broad-spectrum SPF 30–50—while evening slots follow a predictable four-night loop:
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Cycle Night</th>
                <th className="p-3.5">Primary Evening Focus</th>
                <th className="p-3.5">Example Layering Sequence</th>
                <th className="p-3.5">Barrier Goal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Night 1 — Exfoliation</td>
                <td className="p-3.5">AHA (dry/sun-damaged) or 2% BHA (oily/congested)</td>
                <td className="p-3.5">Cleanse &rarr; dry skin &rarr; acid leave-on &rarr; ceramide cream</td>
                <td className="p-3.5">Clear compact corneocytes</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Night 2 — Retinoid</td>
                <td className="p-3.5">Retinol (0.2%–0.5%) or Retinaldehyde (0.05%–0.1%)</td>
                <td className="p-3.5">Cleanse &rarr; pea-size retinoid &rarr; niacinamide/ceramide moisturizer</td>
                <td className="p-3.5">Support cell turnover</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-slate-900">Nights 3 &amp; 4 — Recovery</td>
                <td className="p-3.5">Peptides, panthenol, centella, squalane &amp; ceramides</td>
                <td className="p-3.5">Cleanse &rarr; hydrating peptide serum &rarr; rich barrier balm</td>
                <td className="p-3.5">Rebuild intercellular lipids</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-base font-extrabold text-slate-900">4 Pre-Checkout Label Checks That Prevent Wasted Spend</h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li><strong>Verify the exact Vitamin C form in the INCI list:</strong> Look for <code>Ascorbic Acid</code> if you want the low-pH Duke formula, or <code>3-O-Ethyl Ascorbic Acid</code> / <code>Ascorbyl Glucoside</code> / <code>Tetrahexyldecyl Ascorbate</code> if you want longer shelf life and pH 5.5 gentleness.</li>
            <li><strong>Reject open-jar packaging for retinoids and antioxidants:</strong> Wide-mouth jars expose oxygen-sensitive actives on every use. Prefer airless pumps or collapsible aluminum tubes.</li>
            <li><strong>Calculate cost per 30 mL (1 fl oz):</strong> Illustrative example—a $28 serum in a 50 mL K-beauty pump costs $16.80 per 30 mL, whereas a $24 serum in a tiny 15 mL bottle actually costs $48.00 per 30 mL.</li>
            <li><strong>Keep body care fragrance-mindful on freshly exfoliated skin:</strong> Reserve aromatic bath and shower gels for intact body skin, and apply unscented urea or ceramide lotions after body shaving or glycolic body washes.</li>
          </ol>
        </div>
      </section>

      {/* Dark Promo Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950 text-white rounded-2xl p-6 sm:p-8 space-y-4 shadow-md">
        <p className="text-xs font-extrabold uppercase tracking-wider text-teal-300">Verified Official Storefronts</p>
        <h2 className="text-xl sm:text-2xl font-black">
          Compare Authentic K-Beauty Sunscreens, Barrier Serums &amp; Botanical Body Care
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
          Purchasing active skincare from authorized storefronts reduces counterfeit and heat-degraded grey-market inventory risks. Check current multi-pack promotions and ingredient disclosures directly below:
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://app.partnermatic.com/track/175di_aUTf1T2oQj4nuqB0Xzc8WC06mTuiTENrNC_aad32L6Y7EZvSY"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#14b8a6", color: "#ffffff" }}
            className="cta-glow inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold hover:opacity-95 transition"
          >
            <span>Shop Serums &amp; Sunscreens at Olive Young Global</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://bbux.me/R9xBaT4M2"
            target="_blank"
            rel="sponsored noopener nofollow"
            referrerPolicy="unsafe-url"
            data-qa="color: #ffffff !important"
            style={{ background: "#334155", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold hover:opacity-90 transition"
          >
            <span>Browse Bath &amp; Body Care at Molton Brown US</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Collapsible FAQ Section */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-teal-600" /> Frequently Asked Questions
        </h2>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Why does pure L-ascorbic acid require a formulation pH below 3.5?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            According to foundational percutaneous absorption research by Dr. Sheldon Pinnell and colleagues (2001), L-ascorbic acid has a pKa near 4.17 and must remain uncharged (protonated) at a pH below 3.5 to cross the lipid-rich stratum corneum efficiently.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Can niacinamide and Vitamin C be used in the same morning routine?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            In modern room-temperature skincare routines, sequential layering of a low-pH Vitamin C serum followed 60 seconds later by a 4% to 5% niacinamide moisturizer rarely causes chemical hydrolysis into nicotinic acid, though reactive skin types can still separate them if transient flushing occurs.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>Why should benzoyl peroxide and standard retinol be separated?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Benzoyl peroxide is a strong oxidizing agent that can degrade unencapsulated retinol on contact while compounding dryness and peeling. Dermatological protocols commonly place benzoyl peroxide washes or spot treatments in the morning and retinoids at night.
          </p>
        </details>
        <details className="border border-slate-200 rounded-xl p-4 bg-slate-50/60">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-sm text-slate-900">
            <span>How many nights per week should glycolic or salicylic acid be alternated with retinol?</span>
            <ChevronDown className="w-4 h-4 text-slate-500 faq-chevron transition-transform shrink-0" />
          </summary>
          <p className="text-sm text-slate-600 leading-relaxed pt-3">
            Skin-cycling schedules typically reserve 1 to 2 evenings per week for an AHA or BHA exfoliant, 2 to 3 separate evenings for a retinoid, and 2 barrier-recovery nights using ceramides, squalane, and panthenol without low-pH acids.
          </p>
        </details>
      </section>

      {/* Related Internal Guides */}
      <section className="space-y-4">
        <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-teal-600" /> Related Specification &amp; Ownership Guides
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/reviews/water-filter-pitcher-vs-under-sink-ro"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Home &amp; Water</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Water Filter Pitcher vs Under-Sink Carbon vs RO: NSF Standards &amp; 5-Year Cost &rarr;
            </p>
          </Link>
          <Link
            href="/reviews/percale-vs-sateen-vs-bamboo-sheets-guide"
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 transition space-y-1.5"
          >
            <p className="text-xs font-bold text-teal-700 uppercase">Sleep &amp; Bedding</p>
            <p className="font-extrabold text-slate-900 text-sm">
              Percale vs Sateen vs Bamboo Sheets: Thread Count Myth &amp; Breathability Guide &rarr;
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
