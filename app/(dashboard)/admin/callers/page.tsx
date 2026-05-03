"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { EmptyState, LoadingPage } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/modal";
import {
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
} from "@/components/ui/table";
import { Select } from "@/components/ui/select";
import { CheckCircle, XCircle, Shield, ShieldOff } from "lucide-react";
import { getAllCallers, approveCaller, banCaller, updateCallerTier } from "@/lib/users";
import { User, UserTier } from "@/types";
import { formatDate, TIER_COLORS, TIER_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type ActionState = { type: "approve" | "ban" | "unban"; user: User } | null;

export default function AdminCallersPage() {
  const [callers, setCallers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionState, setActionState] = useState<ActionState>(null);
  const [acting, setActing] = useState(false);
  const [filter, setFilter] = useState<"all" | "pending" | "active" | "banned">("all");

  const load = async () => {
    const data = await getAllCallers();
    setCallers(data.sort((a, b) => b.created_at.localeCompare(a.created_at)));
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleAction = async () => {
    if (!actionState) return;
    setActing(true);
    try {
      if (actionState.type === "approve") {
        await approveCaller(actionState.user.id);
        toast.success(`${actionState.user.name} approved!`);
      } else if (actionState.type === "ban") {
        await banCaller(actionState.user.id, true);
        toast.success(`${actionState.user.name} banned.`);
      } else {
        await banCaller(actionState.user.id, false);
        toast.success(`${actionState.user.name} unbanned.`);
      }
      await load();
    } finally {
      setActing(false);
      setActionState(null);
    }
  };

  const handleTierChange = async (uid: string, tier: UserTier) => {
    await updateCallerTier(uid, tier, true);
    await load();
    toast.success("Tier updated (manual override).");
  };

  const filtered = callers.filter((c) => {
    if (filter === "pending") return !c.is_approved && !c.is_banned;
    if (filter === "active") return c.is_approved && !c.is_banned;
    if (filter === "banned") return c.is_banned;
    return true;
  });

  if (loading) return <LoadingPage />;

  return (
    <div>
      <Header
        title="Caller Management"
        subtitle={`${callers.length} callers total · ${callers.filter((c) => !c.is_approved).length} pending`}
        actions={
          <div className="flex items-center gap-2">
            {(["all", "pending", "active", "banned"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors",
                  filter === f
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        }
      />

      <div className="p-6">
        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          {filtered.length === 0 ? (
            <EmptyState message={`No ${filter === "all" ? "" : filter + " "}callers found.`} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>UPI</TableHead>
                  <TableHead>Tier</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((caller) => (
                  <TableRow key={caller.id}>
                    <TableCell className="font-medium text-gray-900">{caller.name}</TableCell>
                    <TableCell className="text-gray-500">{caller.email}</TableCell>
                    <TableCell className="text-gray-500">{caller.phone || "—"}</TableCell>
                    <TableCell className="text-gray-500">{caller.upi || "—"}</TableCell>
                    <TableCell>
                      <Select
                        value={caller.tier}
                        onChange={(e) => handleTierChange(caller.id, e.target.value as UserTier)}
                        options={["bronze", "silver", "gold"].map((t) => ({
                          value: t,
                          label: TIER_LABELS[t],
                        }))}
                        className={cn("h-7 text-xs w-28", TIER_COLORS[caller.tier])}
                      />
                      {caller.tier_manually_override && (
                        <p className="text-xs text-amber-600 mt-0.5">Manual override</p>
                      )}
                    </TableCell>
                    <TableCell>
                      {caller.is_banned ? (
                        <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-600">
                          Banned
                        </span>
                      ) : caller.is_approved ? (
                        <span className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-600">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-600">
                          Pending
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-gray-400">{formatDate(caller.created_at)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        {!caller.is_approved && !caller.is_banned && (
                          <Button
                            size="sm"
                            variant="success"
                            onClick={() => setActionState({ type: "approve", user: caller })}
                          >
                            <CheckCircle className="h-3.5 w-3.5" />
                            Approve
                          </Button>
                        )}
                        {caller.is_banned ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setActionState({ type: "unban", user: caller })}
                          >
                            <Shield className="h-3.5 w-3.5" />
                            Unban
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => setActionState({ type: "ban", user: caller })}
                          >
                            <ShieldOff className="h-3.5 w-3.5" />
                            Ban
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={!!actionState}
        onClose={() => setActionState(null)}
        onConfirm={handleAction}
        loading={acting}
        title={
          actionState?.type === "approve"
            ? "Approve Caller"
            : actionState?.type === "ban"
            ? "Ban Caller"
            : "Unban Caller"
        }
        description={
          actionState?.type === "approve"
            ? `Are you sure you want to approve ${actionState?.user.name}? They will gain full access to the caller panel.`
            : actionState?.type === "ban"
            ? `Ban ${actionState?.user.name}? They will lose access to the system.`
            : `Restore access for ${actionState?.user.name}?`
        }
        confirmLabel={
          actionState?.type === "approve"
            ? "Approve"
            : actionState?.type === "ban"
            ? "Ban"
            : "Unban"
        }
        variant={actionState?.type === "ban" ? "danger" : "default"}
      />
    </div>
  );
}
