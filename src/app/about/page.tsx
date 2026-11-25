import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About GlowLifeFocus — Independent Consumer Buying Guides",
  description: "Learn how GlowLifeFocus researches skincare ingredients, sleep ergonomics, home water filtration, and everyday consumer products.",
  alternates: { canonical: "https://www.glowlifefocus.com/about" },
};

export default function AboutPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6 text-slate-700 leading-relaxed">
      <h1 className="text-3xl font-extrabold text-slate-900">About GlowLifeFocus</h1>
      <p>
        <strong>GlowLifeFocus</strong> (<code>https://www.glowlifefocus.com</code>) is an independent consumer research publication focused on clear, specification-driven buying guides and interactive ownership cost calculators across five everyday verticals:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Beauty &amp; Skincare:</strong> Active ingredient pH compatibility, UV filter chemistry, and cost-per-milliliter comparisons.</li>
        <li><strong>Sleep &amp; Wellness:</strong> Mattress coil gauge, foam density (PCF), firmness ILD ranges, and ergonomic recovery gear.</li>
        <li><strong>Home &amp; Filtration:</strong> NSF/ANSI water filter certifications, replacement cartridge 5-year TCO, and bedding weave analysis.</li>
        <li><strong>Apparel &amp; Travel Gear:</strong> Fabric GSM durability, luggage dimensions, and everyday carry specifications.</li>
        <li><strong>Everyday Tech &amp; Security:</strong> Household password vaults, zero-knowledge encryption architecture, and productivity tools.</li>
      </ul>
      <h2 className="text-xl font-bold text-slate-900 pt-4">How We Evaluate Products</h2>
      <p>
        Rather than relying on vague marketing adjectives or unverifiable claims, our editorial guides compile published manufacturer specifications, third-party certification registries (such as NSF/ANSI, CertiPUR-US, and OEKO-TEX), and multi-year consumable replacement math so shoppers can compare true total cost of ownership before purchasing.
      </p>
      <h2 className="text-xl font-bold text-slate-900 pt-4">Contact Our Editorial Desk</h2>
      <p>
        For partnership inquiries, specification corrections, or media compliance questions, contact us at <strong>editorial@glowlifefocus.com</strong>.
      </p>
    </article>
  );
}
