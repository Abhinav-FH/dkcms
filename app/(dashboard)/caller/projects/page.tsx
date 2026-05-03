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
import { Plus, CheckCircle } from "lucide-react";
import { addProject, getProjectsByCallerId } from "@/lib/projects";
import { getCustomersByCallerId } from "@/lib/customers";
import { Project, Customer } from "@/types";
import { PROJECT_STATUS_COLORS, formatCurrency, formatDate } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function CallerProjectsPage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    customer_id: "",
    estimated_amount: "",
    description: "",
  });

  const load = async () => {
    if (!user) return;
    const [p, c] = await Promise.all([
      getProjectsByCallerId(user.id),
      getCustomersByCallerId(user.id),
    ]);
    setProjects(p.sort((a, b) => b.created_at.localeCompare(a.created_at)));
    setCustomers(c.filter((c) => c.status === "verified"));
    setLoading(false);
  };

  useEffect(() => { load(); }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await addProject({
        customer_id: form.customer_id,
        caller_id: user!.id,
        estimated_amount: parseFloat(form.estimated_amount),
        description: form.description,
      });
      setSuccess(true);
      await load();
      setTimeout(() => { setSuccess(false); setModalOpen(false); }, 1500);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const resetModal = () => {
    setModalOpen(false);
    setForm({ customer_id: "", estimated_amount: "", description: "" });
    setSuccess(false);
  };

  const getCustomerName = (id: string) =>
    customers.find((c) => c.id === id)?.name ?? id;

  if (loading) return <LoadingPage />;

  return (
    <div>
      <Header
        title="My Projects"
        subtitle={`${projects.length} total projects`}
        actions={
          <Button onClick={() => setModalOpen(true)} disabled={customers.length === 0}>
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        }
      />

      <div className="p-6">
        {customers.length === 0 && (
          <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
            You need at least one <strong>verified customer</strong> to create a project.
          </div>
        )}

        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          {projects.length === 0 ? (
            <EmptyState message="No projects yet. Create your first project!" />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Estimated Amount</TableHead>
                  <TableHead>Final Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {projects.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium text-gray-900">
                      {getCustomerName(p.customer_id)}
                    </TableCell>
                    <TableCell>{formatCurrency(p.estimated_amount)}</TableCell>
                    <TableCell>
                      {p.final_amount > 0 ? formatCurrency(p.final_amount) : "—"}
                    </TableCell>
                    <TableCell>
                      <span className={cn(
                        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize",
                        PROJECT_STATUS_COLORS[p.status]
                      )}>
                        {p.status}
                      </span>
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate text-gray-500">
                      {p.description || "—"}
                    </TableCell>
                    <TableCell className="text-gray-400">{formatDate(p.created_at)}</TableCell>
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
        title="Create New Project"
        description="Select a verified customer and enter the estimated amount."
      >
        {success ? (
          <div className="flex flex-col items-center py-6 text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mb-3" />
            <p className="text-sm font-medium text-gray-900">Project created!</p>
            <p className="text-xs text-gray-500 mt-1">Waiting for admin verification.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Select
              label="Customer *"
              value={form.customer_id}
              onChange={(e) => setForm((p) => ({ ...p, customer_id: e.target.value }))}
              placeholder="Select a verified customer"
              options={customers.map((c) => ({ value: c.id, label: `${c.name} — ${c.phone}` }))}
              required
            />

            <Input
              label="Estimated Amount (₹) *"
              type="number"
              placeholder="50000"
              min="1"
              value={form.estimated_amount}
              onChange={(e) => setForm((p) => ({ ...p, estimated_amount: e.target.value }))}
              required
            />

            <Textarea
              label="Description"
              placeholder="What does this project involve?"
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            />

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={resetModal}>Cancel</Button>
              <Button type="submit" loading={submitting}>Create Project</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
