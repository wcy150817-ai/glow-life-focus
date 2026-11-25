import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Editorial & Affiliate Disclosure Policy",
  description: "GlowLifeFocus editorial integrity standards, fact-checking methodology, and FTC affiliate compensation disclosure.",
  alternates: { canonical: "https://www.glowlifefocus.com/editorial-policy" },
};

export default function EditorialPolicyPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6 text-slate-700 leading-relaxed">
      <h1 className="text-3xl font-extrabold text-slate-900">Editorial &amp; Affiliate Disclosure Policy</h1>
      <p>
        Transparency and accuracy are foundational to <strong>GlowLifeFocus</strong>. Every buying guide and calculator published on <code>https://www.glowlifefocus.com</code> adheres to strict editorial and FTC disclosure standards:
      </p>
      <h2 className="text-xl font-bold text-slate-900 pt-3">1. Evidence-Based Specification Analysis</h2>
      <p>
        We never fabricate hands-on lab tests, star ratings, or customer testimonials. Every quantitative comparison clearly cites its public source—including official manufacturer technical sheets, NSF/ANSI certification databases, dermatological literature, and published retail pricing tiers. Because merchant prices and promotions change frequently, readers should always verify live pricing on the official merchant checkout page.
      </p>
      <h2 className="text-xl font-bold text-slate-900 pt-3">2. FTC Affiliate Compensation Disclosure</h2>
      <p>
        In compliance with Federal Trade Commission (FTC) 16 CFR Part 255 guidelines, GlowLifeFocus discloses that some outbound links to merchants are affiliate referral links managed through partner networks including Impact, PartnerMatic, PartnerBoost, and Rakuten Advertising. If you click an affiliate link and complete a qualifying purchase, GlowLifeFocus may earn a commission at zero additional cost to you.
      </p>
      <h2 className="text-xl font-bold text-slate-900 pt-3">3. Referrer Transparency</h2>
      <p>
        To comply with partner network transparency standards, our pages preserve standard HTTP referrer headers on outbound merchant links so partner networks can accurately attribute traffic originating from <code>https://www.glowlifefocus.com</code>.
      </p>
    </article>
  );
}
