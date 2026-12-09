// Enable a white-label partner account and set credits.
// Usage: node scripts/make-partner.mjs <email> <partner-name> <credits> [logo-url]
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const [email, partnerName, creditsRaw, logoUrl] = process.argv.slice(2);
  if (!email || !partnerName) {
    console.error("Usage: node scripts/make-partner.mjs <email> <partner-name> <credits> [logo-url]");
    process.exit(1);
  }
  const credits = Number(creditsRaw || 0);

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    console.error(`No user with email ${email}. The partner must sign up first, then this script enables the account.`);
    process.exit(1);
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      role: "PARTNER",
      partnerActive: true,
      partnerName,
      partnerCredits: credits,
      partnerLogoUrl: logoUrl || null,
      companyName: user.companyName || partnerName,
    },
    select: { email: true, partnerName: true, partnerCredits: true, role: true },
  });

  console.log("Partner enabled:", updated);
  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});
