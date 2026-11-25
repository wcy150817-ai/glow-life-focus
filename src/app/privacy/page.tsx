import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy and cookie disclosure for GlowLifeFocus (https://www.glowlifefocus.com).",
  alternates: { canonical: "https://www.glowlifefocus.com/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6 text-slate-700 leading-relaxed">
      <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
      <p className="text-sm text-slate-500">Effective Date: November 25, 2026</p>
      <p>
        <strong>GlowLifeFocus</strong> (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects visitor privacy. All interactive calculators on <code>https://www.glowlifefocus.com</code> execute locally in your browser without requiring account registration or personal data submission.
      </p>
      <h2 className="text-xl font-bold text-slate-900 pt-3">Log Data &amp; Outbound Affiliate Attribution</h2>
      <p>
        Like standard web publishers, our hosting provider records basic request metadata (browser user-agent, anonymized IP, and timestamp) for security and performance monitoring. When you click an outbound merchant link marked with <code>rel=&quot;sponsored&quot;</code>, the partner affiliate network (such as Impact or PartnerMatic) receives the referring page URL on <code>glowlifefocus.com</code> and may set an attribution cookie on the merchant domain to credit qualifying referrals.
      </p>
      <h2 className="text-xl font-bold text-slate-900 pt-3">Your Choices</h2>
      <p>
        You may clear or block third-party cookies at any time via your browser settings. For privacy questions, email <strong>privacy@glowlifefocus.com</strong>.
      </p>
    </article>
  );
}
