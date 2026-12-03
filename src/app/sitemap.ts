import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.glowlifefocus.com";
  const routes = [
    "",
    "/reviews/daily-skincare-ingredient-checker",
    "/reviews/kdf-55-vs-vitamin-c-shower-filter-hard-water-guide",
    "/reviews/tens-ems-neck-massager-vs-percussion-gun-guide",
    "/reviews/magnesium-glycinate-vs-citrate-elemental-dose-calculator",
    "/reviews/sleep-cycle-calculator-by-age",
    "/reviews/hybrid-vs-memory-foam-mattress-guide",
    "/reviews/percale-vs-sateen-vs-bamboo-sheets-guide",
    "/reviews/weighted-blanket-weight-chart-cooling-guide",
    "/reviews/sleeping-pad-r-value-tent-denier-temperature-calculator",
    "/reviews/water-filter-pitcher-vs-under-sink-ro",
    "/reviews/hepa-air-purifier-cadr-room-size-calculator",
    "/reviews/electric-tankless-bidet-seat-vs-attachment-guide",
    "/reviews/indoor-hydroponic-garden-ppfd-electricity-calculator",
    "/reviews/loose-leaf-vs-tea-bags-water-temp-caffeine-calculator",
    "/reviews/kitchen-drawer-divider-spice-jar-organizer-sizing-calculator",
    "/reviews/polarized-vs-non-polarized-sunglasses-guide",
    "/reviews/upf-50-sun-shirt-vs-spf-sunscreen-uv-guide",
    "/reviews/pointed-vs-square-vs-almond-toe-work-flats-guide",
    "/reviews/dual-band-gps-amoled-vs-mip-outdoor-smartwatch-guide",
    "/reviews/family-password-manager-comparison",
    "/reviews/wireguard-vs-openvpn-router-travel-vpn-guide",
    "/reviews/usb-c-pd-gan-charger-power-bank-watt-hour-calculator",
    "/reviews/portable-tire-inflator-jump-starter-psi-cranking-calculator",
    "/about",
    "/editorial-policy",
    "/privacy",
    "/terms",
  ];
  return routes.map((r) => ({
    url: `${baseUrl}${r}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: r === "" ? 1.0 : r.startsWith("/reviews/") ? 0.9 : 0.6,
  }));
}
