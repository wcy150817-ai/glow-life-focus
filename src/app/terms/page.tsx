import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Website Usage & Disclaimers",
  description:
    "Read the GlowLifeFocus Terms of Service covering informational calculators, specification disclaimers, and merchant referral links.",
  alternates: { canonical: "https://www.glowlifefocus.com/terms" },
};

export default function TermsPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5 text-slate-700 leading-relaxed">
        <p className="text-xs font-bold uppercase tracking-wider text-teal-700">Legal &amp; Compliance</p>
        <h1 className="text-3xl font-extrabold text-slate-900">Terms of Service</h1>
        <p className="text-xs text-slate-500">Last Updated: November 25, 2026</p>

        <h2 className="text-xl font-bold text-slate-900 pt-2">1. Informational &amp; Educational Purpose</h2>
        <p className="text-sm leading-relaxed">
          All calculators, ingredient compatibility matrices, sleep firmness estimators, and ownership cost models on <strong>GlowLifeFocus</strong> (<code>https://www.glowlifefocus.com</code>) are provided strictly for general consumer research. Content on this website does not constitute medical, dermatological, orthopedic, or financial advice.
        </p>

        <h2 className="text-xl font-bold text-slate-900 pt-2">2. Specification &amp; Pricing Accuracy</h2>
        <p className="text-sm leading-relaxed">
          Manufacturers periodically revise product formulations, NSF/ANSI certification scopes, warranty terms, and retail prices without prior notice. Readers must verify current specifications, INCI ingredient labels, and live checkout pricing directly on the official merchant website before purchasing.
        </p>

        <h2 className="text-xl font-bold text-slate-900 pt-2">3. Third-Party Merchant Links</h2>
        <p className="text-sm leading-relaxed">
          GlowLifeFocus links to independent third-party merchants through affiliate tracking networks (including Impact, PartnerMatic, PartnerBoost, and Linkbux). All orders, returns, warranties, and customer support inquiries are fulfilled solely by the respective merchant under their own terms of sale.
        </p>

        <h2 className="text-xl font-bold text-slate-900 pt-2">4. Contact</h2>
        <p className="text-sm leading-relaxed">
          Questions regarding these Terms of Service may be directed to <strong>editorial@glowlifefocus.com</strong>.
        </p>
      </section>
    </article>
  );
}
