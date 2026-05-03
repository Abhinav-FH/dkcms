"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal, ConfirmDialog } from "@/components/ui/modal";
import { EmptyState, LoadingPage } from "@/components/ui/card";
import {
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
} from "@/components/ui/table";
import { Select } from "@/components/ui/select";
import { CheckCircle, Eye } from "lucide-react";
import { getAllProjects, updateProjectStatus } from "@/lib/projects";
import { getAllCustomers } from "@/lib/customers";
import { getAllCallers } from "@/lib/users";
import { Project, Customer, User } from "@/types";
import { PROJECT_STATUS_COLORS, formatCurrency, formatDate } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [callers, setCallers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "estimate" | "verified" | "ongoing" | "completed">("estimate");

  // Verify modal
  const [verifyModal, setVerifyModal] = useState<Project | null>(null);
  const [finalAmount, setFinalAmount] = useState("");
  const [verifying, setVerifying] = useState(false);

  // Status update
  const [statusModal, setStatusModal] = useState<Project | null>(null);
  const [newStatus, setNewStatus] = useState<Project["status"]>("ongoing");
  const [updating, setUpdating] = useState(false);

  const load = async () => {
    const [p, c, cal] = await Promise.all([
      getAllProjects(),
      getAllCustomers(),
      getAllCallers(),
    ]);
    setProjects(p.sort((a, b) => b.created_at.localeCompare(a.created_at)));
    setCustomers(c);
    setCallers(cal);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const getCustomerName = (id: string) =>
    customers.find((c) => c.id === id)?.name ?? "—";

  const getCallerName = (id: string) =>
    callers.find((c) => c.id === id)?.name ?? "—";

  const handleVerify = async () => {
    if (!verifyModal || !finalAmount) return;
    setVerifying(true);
    try {
      await updateProjectStatus(verifyModal.id, "verified", parseFloat(finalAmount));
      toast.success("Project verified with final amount!");
      await load();
      setVerifyModal(null);
      setFinalAmount("");
    } finally {
      setVerifying(false);
    }
  };

  const handleStatusUpdate = async () => {
    if (!statusModal) return;
    setUpdating(true);
    try {
      await updateProjectStatus(statusModal.id, newStatus);
      toast.success(`Project status updated to ${newStatus}.`);
      await load();
      setStatusModal(null);
    } finally {
      setUpdating(false);
    }
  };

  const filtered = projects.filter((p) =>
    filter === "all" ? true : p.status === filter
  );

  if (loading) return <LoadingPage />;

  const statusCounts = {
    estimate: projects.filter((p) => p.status === "estimate").length,
    verified: projects.filter((p) => p.status === "verified").length,
    ongoing: projects.filter((p) => p.status === "ongoing").length,
    completed: projects.filter((p) => p.status === "completed").length,
  };

  return (
    <div>
      <Header
        title="Project Management"
        subtitle={`${projects.length} total · ${statusCounts.estimate} estimates pending`}
        actions={
          <div className="flex items-center gap-2 flex-wrap">
            {(["all", "estimate", "verified", "ongoing", "completed"] as const).map((f) => (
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
                {f !== "all" && statusCounts[f] > 0 && (
                  <span className="ml-1 rounded-full bg-white/20 px-1">{statusCounts[f]}</span>
                )}
              </button>
            ))}
          </div>
        }
      />

      <div className="p-6">
        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          {filtered.length === 0 ? (
            <EmptyState message={`No ${filter === "all" ? "" : filter + " "}projects found.`} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Caller</TableHead>
                  <TableHead>Estimated</TableHead>
                  <TableHead>Final Amount</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium text-gray-900">
                      {getCustomerName(p.customer_id)}
                    </TableCell>
                    <TableCell className="text-blue-600">
                      {getCallerName(p.caller_id)}
                    </TableCell>
                    <TableCell>{formatCurrency(p.estimated_amount)}</TableCell>
                    <TableCell>
                      {p.final_amount > 0 ? (
                        <span className="font-medium text-green-700">
                          {formatCurrency(p.final_amount)}
                        </span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </TableCell>
                    <TableCell className="max-w-[160px] truncate text-gray-500">
                      {p.description || "—"}
                    </TableCell>
                    <TableCell>
                      <span className={cn(
                        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize",
                        PROJECT_STATUS_COLORS[p.status]
                      )}>
                        {p.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-gray-400">{formatDate(p.created_at)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        {p.status === "estimate" && (
                          <Button
                            size="sm"
                            variant="success"
                            onClick={() => {
                              setVerifyModal(p);
                              setFinalAmount(p.estimated_amount.toString());
                            }}
                          >
                            <CheckCircle className="h-3.5 w-3.5" />
                            Verify
                          </Button>
                        )}
                        {p.status !== "estimate" && p.status !== "completed" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setStatusModal(p);
                              setNewStatus(p.status === "verified" ? "ongoing" : "completed");
                            }}
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Update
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

      {/* Verify Modal */}
      <Modal
        open={!!verifyModal}
        onClose={() => { setVerifyModal(null); setFinalAmount(""); }}
        title="Verify Project"
        description={`Set the final amount for ${getCustomerName(verifyModal?.customer_id ?? "")}'s project.`}
      >
        <div className="space-y-4">
          <div className="rounded-lg bg-gray-50 border border-gray-200 p-3 text-sm">
            <p className="text-gray-500">Estimated amount</p>
            <p className="font-semibold text-gray-900 mt-0.5">
              {formatCurrency(verifyModal?.estimated_amount ?? 0)}
            </p>
          </div>
          <Input
            label="Final Confirmed Amount (₹) *"
            type="number"
            min="1"
            placeholder="Enter final amount"
            value={finalAmount}
            onChange={(e) => setFinalAmount(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-1">
            <Button variant="outline" onClick={() => { setVerifyModal(null); setFinalAmount(""); }}>
              Cancel
            </Button>
            <Button onClick={handleVerify} loading={verifying} disabled={!finalAmount}>
              Confirm & Verify
            </Button>
          </div>
        </div>
      </Modal>

      {/* Status Update Modal */}
      <Modal
        open={!!statusModal}
        onClose={() => setStatusModal(null)}
        title="Update Project Status"
        description={`Change status for ${getCustomerName(statusModal?.customer_id ?? "")}'s project.`}
      >
        <div className="space-y-4">
          <Select
            label="New Status"
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value as Project["status"])}
            options={[
              { value: "ongoing", label: "Ongoing" },
              { value: "completed", label: "Completed" },
            ]}
          />
          <div className="flex justify-end gap-2 pt-1">
            <Button variant="outline" onClick={() => setStatusModal(null)}>Cancel</Button>
            <Button onClick={handleStatusUpdate} loading={updating}>Update Status</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
