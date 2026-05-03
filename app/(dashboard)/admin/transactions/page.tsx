"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { EmptyState, LoadingPage, StatCard } from "@/components/ui/card";
import {
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
} from "@/components/ui/table";
import { IndianRupee, TrendingUp, Users } from "lucide-react";
import { getAllTransactions } from "@/lib/transactions";
import { getAllCallers } from "@/lib/users";
import { getAllCustomers } from "@/lib/customers";
import { getAllProjects } from "@/lib/projects";
import { Transaction, User, Customer, Project } from "@/types";
import { formatCurrency, formatDate, PAYMENT_MODES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [callers, setCallers] = useState<User[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [modeFilter, setModeFilter] = useState<string>("all");

  useEffect(() => {
    const load = async () => {
      const [txns, cal, cust, proj] = await Promise.all([
        getAllTransactions(),
        getAllCallers(),
        getAllCustomers(),
        getAllProjects(),
      ]);
      setTransactions(txns.sort((a, b) => b.created_at.localeCompare(a.created_at)));
      setCallers(cal);
      setCustomers(cust);
      setProjects(proj);
      setLoading(false);
    };
    load();
  }, []);

  const getCallerName = (id: string) => callers.find((c) => c.id === id)?.name ?? "—";
  const getCustomerName = (id: string) => customers.find((c) => c.id === id)?.name ?? "—";

  const totalRevenue = transactions.reduce((s, t) => s + t.amount, 0);
  const totalCommission = transactions.reduce((s, t) => s + t.commission_amount, 0);
  const uniqueCallers = new Set(transactions.map((t) => t.collected_by)).size;

  const filtered = transactions.filter((t) =>
    modeFilter === "all" ? true : t.mode === modeFilter
  );

  if (loading) return <LoadingPage />;

  return (
    <div>
      <Header
        title="All Transactions"
        subtitle={`${transactions.length} total payments`}
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setModeFilter("all")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
                modeFilter === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
              )}
            >
              All
            </button>
            {PAYMENT_MODES.map((m) => (
              <button
                key={m}
                onClick={() => setModeFilter(m)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors",
                  modeFilter === m
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                )}
              >
                {m}
              </button>
            ))}
          </div>
        }
      />

      <div className="p-6 space-y-5">
        {/* Summary */}
        <div className="grid grid-cols-3 gap-4">
          <StatCard
            title="Total Revenue"
            value={formatCurrency(totalRevenue)}
            subtitle="All payments collected"
            icon={<IndianRupee className="h-5 w-5" />}
            colorClass="text-green-600 bg-green-50"
          />
          <StatCard
            title="Total Commission"
            value={formatCurrency(totalCommission)}
            subtitle="Owed to callers"
            icon={<TrendingUp className="h-5 w-5" />}
            colorClass="text-purple-600 bg-purple-50"
          />
          <StatCard
            title="Active Callers"
            value={uniqueCallers}
            subtitle="With at least 1 transaction"
            icon={<Users className="h-5 w-5" />}
            colorClass="text-blue-600 bg-blue-50"
          />
        </div>

        {/* Per-mode breakdown */}
        <div className="grid grid-cols-4 gap-3">
          {PAYMENT_MODES.map((mode) => {
            const modeTxns = transactions.filter((t) => t.mode === mode);
            const modeTotal = modeTxns.reduce((s, t) => s + t.amount, 0);
            return (
              <div
                key={mode}
                className="rounded-xl border border-gray-200 bg-white p-4 cursor-pointer hover:border-blue-200 transition-colors"
                onClick={() => setModeFilter(mode === modeFilter ? "all" : mode)}
              >
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide capitalize">{mode}</p>
                <p className="mt-1 text-lg font-bold text-gray-900">{formatCurrency(modeTotal)}</p>
                <p className="text-xs text-gray-400">{modeTxns.length} payments</p>
              </div>
            );
          })}
        </div>

        {/* Table */}
        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          {filtered.length === 0 ? (
            <EmptyState message="No transactions found." />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Amount</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Caller</TableHead>
                  <TableHead>Mode</TableHead>
                  <TableHead>Commission</TableHead>
                  <TableHead>Rate</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell>
                      <div className="flex items-center gap-1.5 font-semibold text-gray-900">
                        <IndianRupee className="h-3.5 w-3.5 text-green-600" />
                        {formatCurrency(t.amount)}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-gray-800">
                      {getCustomerName(t.customer_id)}
                    </TableCell>
                    <TableCell className="text-blue-600">
                      {getCallerName(t.collected_by)}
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
                    <TableCell className="max-w-[140px] truncate text-gray-400">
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
    </div>
  );
}
