import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const referer = request.headers.get("referer") || "(EMPTY)";
  const ua = request.headers.get("user-agent") || "";
  return NextResponse.json({
    ok: referer.includes("glowlifefocus.com") || referer.includes("localhost"),
    recordedReferer: referer,
    timestamp: new Date().toISOString(),
    userAgent: ua,
  });
}
