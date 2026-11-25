import React from "react";
import Link from "next/link";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfb] text-slate-900 w-full max-w-full overflow-x-hidden">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 text-decoration-none">
            <span className="w-8 h-8 rounded-lg bg-teal-600 text-white font-extrabold flex items-center justify-center text-sm tracking-tight">
              GL
            </span>
            <span className="font-extrabold text-lg tracking-tight text-slate-900">
              GlowLife<span className="text-teal-600">Focus</span>
            </span>
          </Link>
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link href="/#skincare-beauty" className="hover:text-teal-700">Beauty &amp; Skincare</Link>
            <Link href="/#sleep-wellness" className="hover:text-teal-700">Sleep &amp; Wellness</Link>
            <Link href="/#home-living" className="hover:text-teal-700">Home &amp; Living</Link>
            <Link href="/#digital-essentials" className="hover:text-teal-700">Everyday Tech</Link>
            <Link href="/editorial-policy" className="hover:text-teal-700">Methodology</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full">{children}</main>

      <footer className="border-t border-slate-200 bg-slate-900 text-slate-300 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3 md:col-span-2">
            <p className="font-extrabold text-white text-base">GlowLifeFocus</p>
            <p className="text-slate-400 leading-relaxed max-w-md">
              Specification-driven consumer buying guides, ingredient compatibility tools, and 5-year ownership cost calculators across skincare, wellness, home essentials, and everyday gear.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              <strong>FTC &amp; Partner Disclosure:</strong> GlowLifeFocus participates in affiliate marketing programs (including Impact and PartnerMatic). When you click partner links on our site, we may earn a referral commission at no extra cost to you.
            </p>
          </div>
          <div className="space-y-2.5">
            <p className="font-bold text-white uppercase tracking-wider text-xs">Featured Guides</p>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="/reviews/daily-skincare-ingredient-checker" className="hover:text-white">Skincare Active Compatibility Tool</Link></li>
              <li><Link href="/reviews/hybrid-vs-memory-foam-mattress-guide" className="hover:text-white">Hybrid vs Memory Foam Mattress Guide</Link></li>
              <li><Link href="/reviews/water-filter-pitcher-vs-under-sink-ro" className="hover:text-white">Water Filter 5-Year Cost Calculator</Link></li>
              <li><Link href="/reviews/family-password-manager-comparison" className="hover:text-white">Family Password Manager Comparison</Link></li>
            </ul>
          </div>
          <div className="space-y-2.5">
            <p className="font-bold text-white uppercase tracking-wider text-xs">Standards &amp; Trust</p>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="/about" className="hover:text-white">About GlowLifeFocus</Link></li>
              <li><Link href="/editorial-policy" className="hover:text-white">Editorial &amp; Affiliate Policy</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/referrer-check" className="hover:text-white">Partner Referrer Diagnostics</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500 px-4">
          &copy; 2026 GlowLifeFocus (https://www.glowlifefocus.com). Independent Consumer Research &amp; Buying Guides.
        </div>
      </footer>
    </div>
  );
}
