export const ADMIN_EMAILS = [
  "doorknob.corporation@gmail.com",
  "owner@doorknob.io",
] as const;

export const COMMISSION_RATES: Record<string, number> = {
  bronze: 0.08,
  silver: 0.10,
  gold: 0.12,
};

export const TIER_THRESHOLDS = {
  bronze: { min: 0, max: 5 },
  silver: { min: 6, max: 15 },
  gold: { min: 16, max: Infinity },
};

export const TIER_LABELS: Record<string, string> = {
  bronze: "Bronze",
  silver: "Silver",
  gold: "Gold",
};

export const TIER_COLORS: Record<string, string> = {
  bronze: "text-amber-600 bg-amber-50 border-amber-200",
  silver: "text-slate-500 bg-slate-50 border-slate-200",
  gold: "text-yellow-600 bg-yellow-50 border-yellow-200",
};

export const PROJECT_STATUS_LABELS: Record<string, string> = {
  estimate: "Estimate",
  verified: "Verified",
  ongoing: "Ongoing",
  completed: "Completed",
};

export const PROJECT_STATUS_COLORS: Record<string, string> = {
  estimate: "text-orange-600 bg-orange-50 border-orange-200",
  verified: "text-blue-600 bg-blue-50 border-blue-200",
  ongoing: "text-purple-600 bg-purple-50 border-purple-200",
  completed: "text-green-600 bg-green-50 border-green-200",
};

export const CUSTOMER_STATUS_COLORS: Record<string, string> = {
  pending: "text-orange-600 bg-orange-50 border-orange-200",
  verified: "text-green-600 bg-green-50 border-green-200",
  rejected: "text-red-600 bg-red-50 border-red-200",
};

export const PAYMENT_MODES = ["cash", "upi", "bank", "card"] as const;

export function getTierForCount(count: number): "bronze" | "silver" | "gold" {
  if (count >= 16) return "gold";
  if (count >= 6) return "silver";
  return "bronze";
}

export function getCommissionRate(tier: string): number {
  return COMMISSION_RATES[tier] ?? 0.08;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
