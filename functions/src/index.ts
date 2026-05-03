import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

admin.initializeApp();

const db = admin.firestore();

// ── Commission Rates ─────────────────────────────────────────────────────────
const COMMISSION_RATES: Record<string, number> = {
  bronze: 0.08,
  silver: 0.10,
  gold: 0.12,
};

// ── Tier Thresholds ──────────────────────────────────────────────────────────
function getTierForCount(count: number): "bronze" | "silver" | "gold" {
  if (count >= 16) return "gold";
  if (count >= 6) return "silver";
  return "bronze";
}

// ── Cloud Function 1: Commission Calculation on Transaction Create ────────────
// Triggers when a new transaction document is created.
// Reads the caller's tier, computes commission, and writes it back.
export const onTransactionCreate = functions.firestore
  .document("transactions/{transactionId}")
  .onCreate(async (snap, context) => {
    const data = snap.data();

    if (!data) return;

    // Fetch the caller's current tier
    const callerSnap = await db.collection("users").doc(data.collected_by).get();
    if (!callerSnap.exists) {
      functions.logger.warn(`Caller ${data.collected_by} not found for transaction ${context.params.transactionId}`);
      return;
    }

    const caller = callerSnap.data()!;
    const tier: string = caller.tier ?? "bronze";
    const commission_rate = COMMISSION_RATES[tier] ?? 0.08;
    const commission_amount = Math.round(data.amount * commission_rate);

    // Update the transaction with computed commission values
    await snap.ref.update({
      commission_rate,
      commission_amount,
    });

    functions.logger.info(
      `Commission computed for transaction ${context.params.transactionId}: ` +
      `tier=${tier}, rate=${commission_rate}, amount=${commission_amount}`
    );
  });

// ── Cloud Function 2: Tier Auto-Update on Customer Verified ──────────────────
// Triggers when a customer document is updated.
// If status changes to "verified", recalculates the caller's tier.
export const onCustomerStatusUpdate = functions.firestore
  .document("customers/{customerId}")
  .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();

    // Only trigger when status changes TO "verified"
    if (before.status === after.status) return;
    if (after.status !== "verified") return;

    const callerId: string = after.created_by;
    if (!callerId) return;

    // Fetch caller to check if tier is manually overridden
    const callerSnap = await db.collection("users").doc(callerId).get();
    if (!callerSnap.exists) return;

    const caller = callerSnap.data()!;

    // Skip auto-update if admin has manually set the tier
    if (caller.tier_manually_override === true) {
      functions.logger.info(`Skipping tier auto-update for ${callerId} — manual override is active.`);
      return;
    }

    // Count all verified customers for this caller
    const verifiedSnap = await db
      .collection("customers")
      .where("created_by", "==", callerId)
      .where("status", "==", "verified")
      .get();

    const verifiedCount = verifiedSnap.size;
    const newTier = getTierForCount(verifiedCount);

    // Only update if tier actually changed
    if (caller.tier === newTier) {
      functions.logger.info(`Tier unchanged for ${callerId}: ${newTier}`);
      return;
    }

    await db.collection("users").doc(callerId).update({
      tier: newTier,
    });

    functions.logger.info(
      `Tier auto-updated for caller ${callerId}: ${caller.tier} → ${newTier} ` +
      `(${verifiedCount} verified customers)`
    );
  });

// ── Cloud Function 3: On Caller Approval ─────────────────────────────────────
// Optionally sends a notification or sets defaults when caller is approved.
export const onCallerApproved = functions.firestore
  .document("users/{userId}")
  .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();

    // Detect approval transition
    if (before.is_approved === false && after.is_approved === true) {
      functions.logger.info(`Caller ${context.params.userId} (${after.name}) has been approved.`);
      // Extend here: send email, push notification, etc.
    }

    // Detect ban
    if (!before.is_banned && after.is_banned) {
      functions.logger.info(`Caller ${context.params.userId} (${after.name}) has been banned.`);
    }
  });
