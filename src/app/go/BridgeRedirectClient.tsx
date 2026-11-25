"use client";

import React, { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";

const ALLOWED_SUFFIXES = [
  "partnermatic.com",
  "partnerboost.com",
  "bbux.me",
  "pbee.me",
  "pboost.me",
  "pxf.io",
  "sjv.io",
  "evyy.net",
  "ojrq.net",
  "7eer.net",
  "imp.i114863.net",
  "partnerlinks.io",
  "linksynergy.com",
  "prf.hn",
  "tradedoubler.com",
  "ikhnaie.me",
  "glowlifefocus.com",
];

function isAllowedTarget(raw: string): string | null {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    const host = parsed.hostname.toLowerCase();
    const ok = ALLOWED_SUFFIXES.some((s) => host === s || host.endsWith(`.${s}`));
    return ok ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export function BridgeRedirectClient() {
  const sp = useSearchParams();
  const rawTo = sp.get("to") || "";
  const safeUrl = useMemo(() => isAllowedTarget(rawTo), [rawTo]);

  useEffect(() => {
    if (!safeUrl) return;
    const a = document.createElement("a");
    a.href = safeUrl;
    a.rel = "sponsored noopener";
    a.referrerPolicy = "unsafe-url";
    document.body.appendChild(a);
    a.click();
  }, [safeUrl]);

  if (!rawTo) {
    return (
      <div className="max-w-xl mx-auto my-16 p-8 bg-white rounded-2xl border border-slate-200 text-center space-y-3">
        <h1 className="text-xl font-bold text-slate-900">Partner Redirect Gateway</h1>
        <p className="text-sm text-slate-600">No destination specified. Return to <a href="/" className="text-teal-700 underline">GlowLifeFocus Home</a>.</p>
      </div>
    );
  }

  if (!safeUrl) {
    return (
      <div className="max-w-xl mx-auto my-16 p-8 bg-white rounded-2xl border border-rose-200 text-center space-y-3">
        <h1 className="text-xl font-bold text-rose-700">Unverified Partner Domain</h1>
        <p className="text-sm text-slate-600">For visitor safety, redirects are restricted to verified affiliate tracking domains.</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto my-16 p-8 bg-white rounded-2xl border border-slate-200 text-center space-y-5">
      <div className="w-10 h-10 rounded-full border-4 border-teal-600 border-t-transparent animate-spin mx-auto" />
      <h1 className="text-xl font-bold text-slate-900">Connecting You to Official Merchant Store...</h1>
      <p className="text-sm text-slate-600">
        Verifying partner offer via GlowLifeFocus. If your browser does not redirect within 2 seconds, click below:
      </p>
      <div>
        <a
          href={safeUrl}
          rel="sponsored noopener"
          referrerPolicy="unsafe-url"
          className="inline-block bg-teal-600 text-white font-bold px-6 py-3 rounded-xl text-sm hover:bg-teal-700"
        >
          Continue to Merchant &rarr;
        </a>
      </div>
    </div>
  );
}
