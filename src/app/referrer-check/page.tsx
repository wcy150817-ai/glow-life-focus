import type { Metadata } from "next";
import { ReferrerCheckClient } from "./ReferrerCheckClient";

export const metadata: Metadata = {
  title: "Partner Referrer Pass-Through Diagnostics",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://www.glowlifefocus.com/referrer-check" },
};

export default function ReferrerCheckPage() {
  return <ReferrerCheckClient />;
}
