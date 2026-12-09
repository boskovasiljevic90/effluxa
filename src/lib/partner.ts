import { prisma } from "@/lib/prisma";

export type PartnerPack = {
  id: string;
  label: string;
  reviews: number;
  priceEur: number;
};

export const PARTNER_PACKS: PartnerPack[] = [
  { id: "pack_5", label: "5 reviews", reviews: 5, priceEur: 395 },
  { id: "pack_10", label: "10 reviews", reviews: 10, priceEur: 750 },
  { id: "pack_25", label: "25 reviews", reviews: 25, priceEur: 1750 },
];

export type BrandingSource = {
  role?: string | null;
  partnerActive?: boolean | null;
  partnerName?: string | null;
  partnerLogoUrl?: string | null;
  companyName?: string | null;
  reportFooter?: string | null;
} | null;

export type ReportBranding = {
  isPartner: boolean;
  brandName: string;
  logoUrl: string | null;
  footerNote: string | null;
  showEffluxaCredit: boolean;
};

export function getReportBranding(owner: BrandingSource, agencyWhiteLabel = false): ReportBranding {
  const isPartner = Boolean(
    (owner && owner.role === "PARTNER" && owner.partnerActive) ||
      (agencyWhiteLabel && owner)
  );
  const brandName = isPartner
    ? (owner?.partnerName || owner?.companyName || "Partner").trim()
    : "Effluxa";

  return {
    isPartner,
    brandName,
    logoUrl: isPartner ? owner?.partnerLogoUrl || null : null,
    footerNote: isPartner ? owner?.reportFooter || null : null,
    showEffluxaCredit: isPartner,
  };
}

export function isActivePartner(user?: { role?: string | null; partnerActive?: boolean | null } | null) {
  return Boolean(user && user.role === "PARTNER" && user.partnerActive);
}

export async function partnerCreditStatus(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { role: true, partnerActive: true, partnerCredits: true, partnerName: true },
  });
  return user;
}

export async function deductPartnerCredit(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { partnerCredits: true, role: true, partnerActive: true },
  });
  if (!user || user.role !== "PARTNER" || !user.partnerActive) return true;
  if (user.partnerCredits <= 0) return false;

  await prisma.user.update({
    where: { id: userId },
    data: { partnerCredits: { decrement: 1 } },
  });
  return true;
}

export async function addPartnerCredits(userId: string, credits: number) {
  await prisma.user.update({
    where: { id: userId },
    data: { partnerCredits: { increment: credits } },
  });
}
