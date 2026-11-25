import React from "react";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";

interface AffiliateCtaProps {
  href: string;
  label: string;
  variant?: "primary" | "secondary" | "bar";
  subtext?: string;
}

/**
 * Referer-preserving Affiliate CTA system (PartnerMatic PM08024270 + Impact compliant).
 * Strictly uses rel="sponsored noopener nofollow" + referrerPolicy="unsafe-url" (NEVER noreferrer).
 */
export function AffiliateCta({
  href,
  label,
  variant = "primary",
  subtext,
}: AffiliateCtaProps) {
  if (variant === "bar") {
    return (
      <a
        href={href}
        target="_blank"
        rel="sponsored noopener nofollow"
        referrerPolicy="unsafe-url"
        data-qa="color: #0f766e !important"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          background: "#f0fdfa",
          border: "1px solid #99f6e4",
          color: "#134e4a",
          padding: "14px 18px",
          borderRadius: "14px",
          textDecoration: "none",
          fontWeight: 700,
          fontSize: "0.92rem",
          boxSizing: "border-box",
          width: "100%",
        }}
        className="hover:bg-teal-100/80 transition group"
      >
        <span className="flex items-center gap-2.5 leading-snug">
          <Sparkles className="w-4 h-4 text-teal-600 shrink-0" />
          <span>
            {label}
            {subtext ? (
              <span className="block text-xs font-normal text-teal-800/80 mt-0.5">{subtext}</span>
            ) : null}
          </span>
        </span>
        <ArrowRight className="w-4 h-4 text-teal-700 shrink-0 group-hover:translate-x-1 transition-transform" />
      </a>
    );
  }

  const bg = variant === "primary" ? "#0d9488" : "#0f172a";
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored noopener nofollow"
      referrerPolicy="unsafe-url"
      data-qa="color: #ffffff !important"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        background: bg,
        color: "#ffffff",
        padding: "13px 22px",
        borderRadius: "12px",
        fontWeight: 700,
        fontSize: "0.92rem",
        textDecoration: "none",
        textAlign: "center",
        boxSizing: "border-box",
        maxWidth: "100%",
      }}
      className={variant === "primary" ? "cta-glow hover:opacity-95 transition" : "hover:opacity-90 transition"}
    >
      <span>{label}</span>
      <ExternalLink className="w-4 h-4 shrink-0" />
    </a>
  );
}
