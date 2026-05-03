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
import { CheckCircle, XCircle } from "lucide-react";
import { getAllCustomers, updateCustomerStatus, deleteCustomer } from "@/lib/customers";
import { getAllCallers } from "@/lib/users";
import { updateCallerTier } from "@/lib/users";
import { getVerifiedCustomerCountForCaller } from "@/lib/customers";
import { Customer, User } from "@/types";
import { CUSTOMER_STATUS_COLORS, formatDate, getTierForCount } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type ActionState = { type: "approve" | "reject"; customer: Customer } | null;

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [callers, setCallers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionState, setActionState] = useState<ActionState>(null);
  const [acting, setActing] = useState(false);
  const [filter, setFilter] = useState<"all" | "pending" | "verified" | "rejected">("pending");

  const load = async () => {
    const [custs, callerList] = await Promise.all([getAllCustomers(), getAllCallers()]);
    setCustomers(custs.sort((a, b) => b.created_at.localeCompare(a.created_at)));
    setCallers(callerList);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleAction = async () => {
    if (!actionState) return;
    setActing(true);
    try {
      if (actionState.type === "approve") {
        await updateCustomerStatus(actionState.customer.id, "verified");
        // Auto-update tier for the caller
        const callerId = actionState.customer.created_by;
        const caller = callers.find((c) => c.id === callerId);
        if (caller && !caller.tier_manually_override) {
          const count = await getVerifiedCustomerCountForCaller(callerId);
          const newTier = getTierForCount(count);
          await updateCallerTier(callerId, newTier, false);
        }
        toast.success("Customer verified!");
      } else {
        await updateCustomerStatus(actionState.customer.id, "rejected");
        toast.success("Customer rejected.");
      }
      await load();
    } finally {
      setActing(false);
      setActionState(null);
    }
  };

  const getCallerName = (id: string) =>
    callers.find((c) => c.id === id)?.name ?? id;

  const filtered = customers.filter((c) =>
    filter === "all" ? true : c.status === filter
  );

  if (loading) return <LoadingPage />;

  return (
    <div>
      <Header
        title="Customer Verification"
        subtitle={`${customers.filter((c) => c.status === "pending").length} pending · ${customers.filter((c) => c.status === "verified").length} verified`}
        actions={
          <div className="flex items-center gap-2">
            {(["all", "pending", "verified", "rejected"] as const).map((f) => (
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
            <EmptyState message={`No ${filter === "all" ? "" : filter + " "}customers found.`} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Business Type</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Added By</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium text-gray-900">{c.name}</TableCell>
                    <TableCell className="text-gray-500">{c.phone}</TableCell>
                    <TableCell>{c.business_type || "—"}</TableCell>
                    <TableCell className="max-w-[160px] truncate text-gray-500">{c.address || "—"}</TableCell>
                    <TableCell className="text-blue-600">{getCallerName(c.created_by)}</TableCell>
                    <TableCell>
                      <span className={cn(
                        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize",
                        CUSTOMER_STATUS_COLORS[c.status]
                      )}>
                        {c.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-gray-400">{formatDate(c.created_at)}</TableCell>
                    <TableCell>
                      {c.status === "pending" && (
                        <div className="flex items-center gap-1.5">
                          <Button
                            size="sm"
                            variant="success"
                            onClick={() => setActionState({ type: "approve", customer: c })}
                          >
                            <CheckCircle className="h-3.5 w-3.5" />
                            Verify
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => setActionState({ type: "reject", customer: c })}
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            Reject
                          </Button>
                        </div>
                      )}
                      {c.status !== "pending" && (
                        <span className="text-xs text-gray-400">—</span>
                      )}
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
        title={actionState?.type === "approve" ? "Verify Customer" : "Reject Customer"}
        description={
          actionState?.type === "approve"
            ? `Verify ${actionState?.customer.name} (${actionState?.customer.phone})? This will count towards the caller's tier.`
            : `Reject ${actionState?.customer.name}? This will mark them as rejected.`
        }
        confirmLabel={actionState?.type === "approve" ? "Verify" : "Reject"}
        variant={actionState?.type === "reject" ? "danger" : "default"}
      />
    </div>
  );
}
