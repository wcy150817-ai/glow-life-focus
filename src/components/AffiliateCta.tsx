import React from "react";

interface AffiliateCtaProps {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
}

/**
 * Affiliate CTA button guaranteed to pass full HTTP Referer (https://www.glowlifefocus.com/...)
 * to PartnerMatic (PM08024270) and Impact. NEVER adds rel="noreferrer".
 */
export function AffiliateCta({ href, label, variant = "primary" }: AffiliateCtaProps) {
  const bg = variant === "primary" ? "#0d9488" : "#0f172a";
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored noopener"
      referrerPolicy="unsafe-url"
      data-qa="color: #ffffff !important"
      style={{
        display: "inline-block",
        background: bg,
        color: "#ffffff",
        padding: "13px 22px",
        borderRadius: "10px",
        fontWeight: 700,
        fontSize: "0.92rem",
        textDecoration: "none",
        textAlign: "center",
        boxSizing: "border-box",
        maxWidth: "100%",
      }}
    >
      {label} &rarr;
    </a>
  );
}
