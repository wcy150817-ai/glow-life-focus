"use client";

import React, { useState } from "react";

export function ReferrerCheckClient() {
  const [echoResult, setEchoResult] = useState<string>("");
  const [testLink, setTestLink] = useState<string>(
    "https://app.partnermatic.com/track/449betXAA924PyCxx6DhBoPcswcdRErVxxxzEcPfV2ga2NdfgvJVoBM"
  );

  async function runEchoTest() {
    setEchoResult("Testing...");
    const res = await fetch("/api/referrer-echo", { referrerPolicy: "unsafe-url" });
    const data = await res.json();
    setEchoResult(JSON.stringify(data, null, 2));
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-8">
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded">
          PM08024270 &middot; Impact Referrer Pass-Through Verification
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Partner Referrer Pass-Through Diagnostics
        </h1>
        <p className="text-slate-600 text-sm leading-relaxed">
          This page verifies that outbound clicks from <strong>https://www.glowlifefocus.com</strong> transmit the full HTTP <code>Referer</code> header to PartnerMatic and Impact tracking endpoints (no <code>noreferrer</code> stripping).
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="font-bold text-slate-900 text-base">1. Self-Check Outbound HTTP Referer Header</h2>
        <button
          type="button"
          onClick={runEchoTest}
          className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-800 cursor-pointer"
        >
          Verify Browser Referer Header
        </button>
        {echoResult && (
          <pre className="bg-slate-950 text-emerald-400 text-xs p-4 rounded-xl overflow-x-auto">
            {echoResult}
          </pre>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="font-bold text-slate-900 text-base">2. Live PartnerMatic / Impact Click Test</h2>
        <label className="block text-xs font-semibold text-slate-600">
          Paste any PartnerMatic or Impact tracking link to trigger a verified click from GlowLifeFocus:
        </label>
        <input
          type="url"
          value={testLink}
          onChange={(e) => setTestLink(e.target.value)}
          className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-mono"
        />
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={testLink}
            target="_blank"
            rel="sponsored noopener"
            referrerPolicy="unsafe-url"
            className="bg-teal-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-teal-700"
          >
            Click Outbound Link (Full Referer Pass-Through) &rarr;
          </a>
          <a
            href={`/go?to=${encodeURIComponent(testLink)}`}
            target="_blank"
            rel="sponsored noopener"
            referrerPolicy="unsafe-url"
            className="bg-slate-100 text-slate-800 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-200"
          >
            Test Bridge URL (/go?to=...)
          </a>
        </div>
      </div>
    </div>
  );
}
