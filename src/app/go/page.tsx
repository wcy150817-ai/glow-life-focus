import React, { Suspense } from "react";
import type { Metadata } from "next";
import { BridgeRedirectClient } from "./BridgeRedirectClient";

export const metadata: Metadata = {
  title: "Redirecting to Partner Store",
  robots: { index: false, follow: false },
};

export default function GoPage() {
  return (
    <Suspense fallback={<div className="max-w-xl mx-auto my-16 p-8 text-center text-slate-500">Loading partner offer...</div>}>
      <BridgeRedirectClient />
    </Suspense>
  );
}
