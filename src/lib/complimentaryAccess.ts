type ComplimentaryAgencyAccessUser = {
  email?: string | null;
  role?: string | null;
  complimentaryAgencyAccessUntil?: Date | string | null;
  complimentaryAgencyAccessRevokedAt?: Date | string | null;
};

type PaidSubscriptionUser = {
  email?: string | null;
  role?: string | null;
  paddleSubscriptionId?: string | null;
  subscriptionStatus?: string | null;
  subscriptionEndDate?: Date | string | null;
};

const PERMANENT_AGENCY_EMAIL = "support@effluxa.com";

function normalizedEmail(value?: string | null) {
  return value?.trim().toLowerCase() || "";
}

/**
 * Effluxa's support account is a product/service account, not a billable customer.
 * Its Agency access must survive Paddle state changes, expiry dates, and admin
 * complimentary-access revocations.
 */
export function isPermanentAgencyAccount(user?: { email?: string | null } | null) {
  return normalizedEmail(user?.email) === PERMANENT_AGENCY_EMAIL;
}

export function hasComplimentaryAgencyAccess(
  user?: ComplimentaryAgencyAccessUser | null,
  now = new Date()
) {
  if (isPermanentAgencyAccount(user)) {
    return true;
  }

  if (
    !user ||
    user.role !== "BUSINESS" ||
    user.complimentaryAgencyAccessRevokedAt ||
    !user.complimentaryAgencyAccessUntil
  ) {
    return false;
  }

  return new Date(user.complimentaryAgencyAccessUntil) > now;
}

export function hasActivePaidSubscription(
  user?: PaidSubscriptionUser | null,
  now = new Date()
) {
  if (
    !user?.paddleSubscriptionId ||
    !["active", "trialing"].includes(user.subscriptionStatus || "")
  ) {
    return false;
  }

  return (
    !user.subscriptionEndDate ||
    new Date(user.subscriptionEndDate) > now
  );
}

export function hasActiveAgencyAccess(
  user?: (ComplimentaryAgencyAccessUser & PaidSubscriptionUser) | null,
  now = new Date()
) {
  if (isPermanentAgencyAccount(user)) {
    return true;
  }

  return (
    user?.role === "BUSINESS" &&
    (hasComplimentaryAgencyAccess(user, now) ||
      hasActivePaidSubscription(user, now))
  );
}
