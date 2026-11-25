"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, ShieldCheck, Sparkles, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/#skincare-beauty", label: "Beauty & Skincare" },
  { href: "/#sleep-wellness", label: "Sleep & Bedding" },
  { href: "/#home-living", label: "Home & Water" },
  { href: "/#style-eyewear", label: "Eyewear & Style" },
  { href: "/#digital-essentials", label: "Household Tech" },
  { href: "/editorial-policy", label: "Methodology" },
];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 w-full max-w-full overflow-x-hidden">
      <div className="bg-slate-950 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-medium text-teal-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            Independent Specification &amp; 5-Year TCO Buying Guides
          </span>
          <span className="text-slate-400 hidden sm:inline">
            Zero Paid Star Ratings &middot; FTC 16 CFR Part 255 Compliant &middot; Updated Nov 2026
          </span>
        </div>
      </div>

      <header className="border-b border-slate-200/80 bg-white/95 backdrop-blur-md sticky top-0 z-40 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 text-white font-extrabold flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="font-black text-lg tracking-tight text-slate-900">
              GlowLife<span className="text-teal-600">Focus</span>
            </span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-teal-700 transition-colors">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/reviews/daily-skincare-ingredient-checker"
              className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold hover:bg-teal-100 transition"
            >
              Interactive Tools &rarr;
            </Link>
            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav aria-label="Mobile Navigation" className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 px-3 rounded-lg text-sm font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1 w-full">{children}</main>

      <footer className="border-t border-slate-200 bg-slate-950 text-slate-300 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3.5 md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-teal-600 text-white font-bold flex items-center justify-center text-xs">
                GL
              </span>
              <span className="font-extrabold text-white text-base tracking-tight">GlowLifeFocus</span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-md text-xs sm:text-sm">
              Specification-driven consumer buying guides, formulation pH checkers, sleep ergonomics selectors, and 5-year ownership cost calculators across beauty, home, eyewear, and everyday digital tools.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 max-w-lg">
              <strong className="text-slate-200">FTC &amp; Partner Disclosure:</strong> GlowLifeFocus participates in affiliate programs (including Impact, PartnerMatic, PartnerBoost, and Linkbux). Clicking merchant links marked as sponsored may earn us a referral commission at zero extra cost to you.
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="font-bold text-white uppercase tracking-wider text-xs">Flagship Guides &amp; Tools</p>
            <ul className="space-y-2 text-slate-400 text-xs sm:text-sm">
              <li><Link href="/reviews/daily-skincare-ingredient-checker" className="hover:text-teal-300">Skincare Active pH Checker</Link></li>
              <li><Link href="/reviews/hybrid-vs-memory-foam-mattress-guide" className="hover:text-teal-300">Hybrid vs Foam Mattress Guide</Link></li>
              <li><Link href="/reviews/percale-vs-sateen-vs-bamboo-sheets-guide" className="hover:text-teal-300">Percale vs Sateen Sheets Guide</Link></li>
              <li><Link href="/reviews/water-filter-pitcher-vs-under-sink-ro" className="hover:text-teal-300">5-Year Water Filter Calculator</Link></li>
              <li><Link href="/reviews/polarized-vs-non-polarized-sunglasses-guide" className="hover:text-teal-300">Polarized Sunglasses VLT Guide</Link></li>
              <li><Link href="/reviews/family-password-manager-comparison" className="hover:text-teal-300">Family Password Vault Comparison</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="font-bold text-white uppercase tracking-wider text-xs">Editorial &amp; Legal</p>
            <ul className="space-y-2 text-slate-400 text-xs sm:text-sm">
              <li><Link href="/about" className="hover:text-teal-300">About GlowLifeFocus</Link></li>
              <li><Link href="/editorial-policy" className="hover:text-teal-300">Editorial &amp; FTC Policy</Link></li>
              <li><Link href="/privacy" className="hover:text-teal-300">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-teal-300">Terms of Service</Link></li>
              <li><Link href="/referrer-check" className="hover:text-teal-300">Partner Referrer Check</Link></li>
            </ul>
            <p className="text-xs text-slate-500 pt-2">Contact: editorial@glowlifefocus.com</p>
          </div>
        </div>
        <div className="border-t border-slate-900 py-5 text-center text-xs text-slate-500 px-4">
          &copy; 2026 GlowLifeFocus (https://www.glowlifefocus.com). All rights reserved.
        </div>
      </footer>
    </div>
  );
}
