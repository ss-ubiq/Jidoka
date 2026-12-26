/**
 * CLUNT distribution, per the certificate issued to Jidoka Automation India LLP by
 * Shandong Hanke Bearing Co., Ltd. dated 1 April 2026: sole distributor, bearings and
 * accessories, India, 1 April 2026 to 31 March 2031. Review this wording at expiry.
 */
export const clunt = {
  href: "/clunt",
  status: "Sole distributor of CLUNT in India",
  summary:
    "JIDOKA is the authorized and sole distributor in India for CLUNT bearings and accessories, made by Shandong Hanke Bearing Co., Ltd.",
  validity: "Authorization period: 1 April 2026 to 31 March 2031.",
  /** The product family CLUNT belongs to (data/families.ts id). */
  familyId: "linear-motion",
  quoteHref: `/request-a-quote?ref=${encodeURIComponent("CLUNT · Bearings and accessories")}`,
} as const;
