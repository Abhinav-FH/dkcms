"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { EmptyState, LoadingPage } from "@/components/ui/card";
import {
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
} from "@/components/ui/table";
import { Plus, CheckCircle, IndianRupee } from "lucide-react";
import { addTransaction, getTransactionsByCallerId } from "@/lib/transactions";
import { getProjectsByCallerId } from "@/lib/projects";
import { getCustomersByCallerId } from "@/lib/customers";
import { Transaction, Project, Customer } from "@/types";
import { PAYMENT_MODES, formatCurrency, formatDate, getCommissionRate, TIER_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function CallerTransactionsPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [preview, setPreview] = useState({ commission_rate: 0, commission_amount: 0 });

  const [form, setForm] = useState({
    project_id: "",
    amount: "",
    mode: "cash",
    notes: "",
  });

  const load = async () => {
    if (!user) return;
    const [txns, prjs, custs] = await Promise.all([
      getTransactionsByCallerId(user.id),
      getProjectsByCallerId(user.id),
      getCustomersByCallerId(user.id),
    ]);
    setTransactions(txns.sort((a, b) => b.created_at.localeCompare(a.created_at)));
    setProjects(prjs.filter((p) => ["verified", "ongoing"].includes(p.status)));
    setCustomers(custs);
    setLoading(false);
  };

  useEffect(() => { load(); }, [user]);

  useEffect(() => {
    if (form.amount && user) {
      const rate = getCommissionRate(user.tier);
      const amt = parseFloat(form.amount) || 0;
      setPreview({ commission_rate: rate, commission_amount: Math.round(amt * rate) });
    } else {
      setPreview({ commission_rate: 0, commission_amount: 0 });
    }
  }, [form.amount, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const proj = projects.find((p) => p.id === form.project_id);
    if (!proj) return;

    setSubmitting(true);
    try {
      await addTransaction({
        project_id: form.project_id,
        customer_id: proj.customer_id,
        amount: parseFloat(form.amount),
        mode: form.mode as any,
        collected_by: user!.id,
        notes: form.notes,
      });
      setSuccess(true);
      await load();
      setTimeout(() => { setSuccess(false); setModalOpen(false); }, 1800);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const resetModal = () => {
    setModalOpen(false);
    setForm({ project_id: "", amount: "", mode: "cash", notes: "" });
    setSuccess(false);
    setPreview({ commission_rate: 0, commission_amount: 0 });
  };

  const getProjectLabel = (p: Project) => {
    const c = customers.find((c) => c.id === p.customer_id);
    return `${c?.name ?? "?"} — ${formatCurrency(p.estimated_amount)}`;
  };

  const totalRevenue = transactions.reduce((s, t) => s + t.amount, 0);
  const totalCommission = transactions.reduce((s, t) => s + t.commission_amount, 0);

  if (loading) return <LoadingPage />;

  return (
    <div>
      <Header
        title="Transactions"
        subtitle={`${transactions.length} total payments recorded`}
        actions={
          <Button onClick={() => setModalOpen(true)} disabled={projects.length === 0}>
            <Plus className="h-4 w-4" />
            Record Payment
          </Button>
        }
      />

      <div className="p-6 space-y-5">
        {/* Summary */}
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Total Collected</p>
            <p className="mt-1 text-xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Commission Earned</p>
            <p className="mt-1 text-xl font-bold text-purple-600">{formatCurrency(totalCommission)}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Your Tier</p>
            <p className="mt-1 text-xl font-bold text-gray-900">{TIER_LABELS[user?.tier ?? "bronze"]}</p>
            <p className="text-xs text-gray-400">{getCommissionRate(user?.tier ?? "bronze") * 100}% rate</p>
          </div>
        </div>

        {projects.length === 0 && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
            You need at least one <strong>verified or ongoing project</strong> to record a payment.
          </div>
        )}

        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          {transactions.length === 0 ? (
            <EmptyState message="No transactions yet. Record your first payment!" />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Amount</TableHead>
                  <TableHead>Mode</TableHead>
                  <TableHead>Commission</TableHead>
                  <TableHead>Rate</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell>
                      <div className="flex items-center gap-1.5 font-semibold text-gray-900">
                        <IndianRupee className="h-3.5 w-3.5 text-green-600" />
                        {formatCurrency(t.amount)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="capitalize rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                        {t.mode}
                      </span>
                    </TableCell>
                    <TableCell className="font-medium text-purple-600">
                      {formatCurrency(t.commission_amount)}
                    </TableCell>
                    <TableCell className="text-gray-500">
                      {(t.commission_rate * 100).toFixed(0)}%
                    </TableCell>
                    <TableCell className="max-w-[160px] truncate text-gray-500">
                      {t.notes || "—"}
                    </TableCell>
                    <TableCell className="text-gray-400">{formatDate(t.created_at)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={resetModal}
        title="Record Payment"
        description="Log a payment collected from a customer."
      >
        {success ? (
          <div className="flex flex-col items-center py-6 text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mb-3" />
            <p className="text-sm font-medium text-gray-900">Payment recorded!</p>
            <p className="text-xs text-gray-500 mt-1">
              Commission of {formatCurrency(preview.commission_amount)} added.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Select
              label="Project *"
              value={form.project_id}
              onChange={(e) => setForm((p) => ({ ...p, project_id: e.target.value }))}
              placeholder="Select a project"
              options={projects.map((p) => ({ value: p.id, label: getProjectLabel(p) }))}
              required
            />

            <Input
              label="Amount Collected (₹) *"
              type="number"
              placeholder="10000"
              min="1"
              value={form.amount}
              onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
              required
            />

            {/* Commission Preview */}
            {preview.commission_amount > 0 && (
              <div className="rounded-lg border border-purple-200 bg-purple-50 px-4 py-3">
                <p className="text-xs font-semibold text-purple-700 mb-1">Commission Preview</p>
                <p className="text-sm text-purple-800">
                  You will earn{" "}
                  <strong className="text-lg">{formatCurrency(preview.commission_amount)}</strong>{" "}
                  ({(preview.commission_rate * 100).toFixed(0)}% of {formatCurrency(parseFloat(form.amount) || 0)})
                </p>
                <p className="text-xs text-purple-600 mt-0.5">
                  Based on your {TIER_LABELS[user?.tier ?? "bronze"]} tier
                </p>
              </div>
            )}

            <Select
              label="Payment Mode *"
              value={form.mode}
              onChange={(e) => setForm((p) => ({ ...p, mode: e.target.value }))}
              options={PAYMENT_MODES.map((m) => ({ value: m, label: m.toUpperCase() }))}
            />

            <Textarea
              label="Notes"
              placeholder="Any payment notes..."
              value={form.notes}
              onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
            />

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={resetModal}>Cancel</Button>
              <Button type="submit" loading={submitting}>Record Payment</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
