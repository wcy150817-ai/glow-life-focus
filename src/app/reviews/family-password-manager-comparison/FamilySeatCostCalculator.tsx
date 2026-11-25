"use client";

import React, { useState } from "react";

export function FamilySeatCostCalculator() {
  const [members, setMembers] = useState<number>(5);
  const [years, setYears] = useState<number>(3);

  // Illustrative annual list math: 1Password Families includes 5 seats (~$5.99/mo list = ~$71.88/yr) + $1/mo per extra seat
  const extra1P = Math.max(0, members - 5);
  const onePassTotal = Math.round((71.88 + extra1P * 12) * years);
  // NordPass Family covers up to 6 accounts (~$3.69/mo–$5.99/mo depending on promo/renewal; illustrative $59.88/yr per 6-pack)
  const nordPacks = Math.ceil(members / 6);
  const nordTotal = Math.round(nordPacks * 59.88 * years);
  // Bitwarden Families covers up to 6 users ($40/yr list per 6-user family org)
  const bwPacks = Math.ceil(members / 6);
  const bwTotal = Math.round(bwPacks * 40 * years);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
      <h2 className="text-lg font-bold text-slate-900">
        Household Family Seat &amp; Multi-Year Cost Estimator (Illustrative List Rates)
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Household Members Needing Vaults: <strong>{members} people</strong>
          </label>
          <input
            type="range"
            min={2}
            max={10}
            value={members}
            onChange={(e) => setMembers(Number(e.target.value))}
            className="w-full accent-violet-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Subscription Horizon: <strong>{years} years</strong>
          </label>
          <select
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white"
          >
            <option value={1}>1 Year</option>
            <option value={3}>3 Years</option>
            <option value={5}>5 Years</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
        <div className="bg-violet-50/70 border border-violet-200 rounded-xl p-4">
          <p className="font-bold text-violet-950">1Password Families</p>
          <p className="text-2xl font-extrabold text-violet-950 mt-1">${onePassTotal}</p>
          <p className="text-xs text-slate-600 mt-1">5 base seats + flexible +$1/mo extra seats</p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="font-bold text-slate-900">NordPass Family</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">${nordTotal}</p>
          <p className="text-xs text-slate-500 mt-1">Up to 6 user accounts per family plan</p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="font-bold text-slate-900">Bitwarden Families</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">${bwTotal}</p>
          <p className="text-xs text-slate-500 mt-1">Up to 6 users, open-source vaults</p>
        </div>
      </div>
    </div>
  );
}
