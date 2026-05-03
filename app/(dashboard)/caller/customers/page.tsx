"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { EmptyState, LoadingPage } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Plus, Phone, AlertCircle, CheckCircle } from "lucide-react";
import { addCustomer, getCustomersByCallerId, checkPhoneExists } from "@/lib/customers";
import { Customer } from "@/types";
import { CUSTOMER_STATUS_COLORS, formatDate } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function CallerCustomersPage() {
  const { user } = useAuth();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    phone: "",
    name: "",
    business_type: "",
    occupation: "",
    address: "",
    notes: "",
  });

  const load = async () => {
    if (!user) return;
    const data = await getCustomersByCallerId(user.id);
    setCustomers(data.sort((a, b) => b.created_at.localeCompare(a.created_at)));
    setLoading(false);
  };

  useEffect(() => { load(); }, [user]);

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((p) => ({ ...p, [key]: e.target.value }));
    if (key === "phone") setPhoneError("");
  };

  const checkPhone = async () => {
    if (!form.phone) return;
    const exists = await checkPhoneExists(form.phone);
    if (exists) {
      setPhoneError(
        "This customer is already registered in DoorKnob system. You cannot add this customer."
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneError) return;

    setSubmitting(true);
    try {
      const exists = await checkPhoneExists(form.phone);
      if (exists) {
        setPhoneError(
          "This customer is already registered in DoorKnob system. You cannot add this customer."
        );
        return;
      }

      await addCustomer({
        ...form,
        created_by: user!.id,
      });

      setSuccess(true);
      setForm({ phone: "", name: "", business_type: "", occupation: "", address: "", notes: "" });
      await load();
      setTimeout(() => {
        setSuccess(false);
        setModalOpen(false);
      }, 1500);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const resetModal = () => {
    setModalOpen(false);
    setForm({ phone: "", name: "", business_type: "", occupation: "", address: "", notes: "" });
    setPhoneError("");
    setSuccess(false);
  };

  if (loading) return <LoadingPage />;

  return (
    <div>
      <Header
        title="My Customers"
        subtitle={`${customers.length} total customers`}
        actions={
          <Button onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" />
            Add Customer
          </Button>
        }
      />

      <div className="p-6">
        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          {customers.length === 0 ? (
            <EmptyState message="No customers yet. Add your first customer!" />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Business Type</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Added</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium text-gray-900">{c.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <Phone className="h-3.5 w-3.5 text-gray-400" />
                        {c.phone}
                      </div>
                    </TableCell>
                    <TableCell>{c.business_type || "—"}</TableCell>
                    <TableCell className="max-w-[180px] truncate">{c.address || "—"}</TableCell>
                    <TableCell>
                      <span className={cn(
                        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize",
                        CUSTOMER_STATUS_COLORS[c.status]
                      )}>
                        {c.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-gray-400">{formatDate(c.created_at)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </div>

      {/* Add Customer Modal */}
      <Modal
        open={modalOpen}
        onClose={resetModal}
        title="Add New Customer"
        description="Customer will be reviewed by admin before activation."
      >
        {success ? (
          <div className="flex flex-col items-center py-6 text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mb-3" />
            <p className="text-sm font-medium text-gray-900">Customer added successfully!</p>
            <p className="text-xs text-gray-500 mt-1">Pending admin verification.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <Input
                label="Phone Number *"
                type="tel"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={set("phone")}
                onBlur={checkPhone}
                required
              />
              {phoneError && (
                <div className="flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2.5 text-sm text-red-600">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{phoneError}</span>
                </div>
              )}
            </div>

            <Input
              label="Customer Name *"
              type="text"
              placeholder="Rahul Gupta"
              value={form.name}
              onChange={set("name")}
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Business Type"
                type="text"
                placeholder="Restaurant, Retail..."
                value={form.business_type}
                onChange={set("business_type")}
              />
              <Input
                label="Occupation"
                type="text"
                placeholder="Owner, Manager..."
                value={form.occupation}
                onChange={set("occupation")}
              />
            </div>

            <Input
              label="Address"
              type="text"
              placeholder="123 Street, City"
              value={form.address}
              onChange={set("address")}
            />

            <Textarea
              label="Notes"
              placeholder="Any additional notes..."
              value={form.notes}
              onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
            />

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={resetModal}>
                Cancel
              </Button>
              <Button type="submit" loading={submitting} disabled={!!phoneError}>
                Add Customer
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
