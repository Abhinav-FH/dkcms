"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { StatCard, LoadingPage } from "@/components/ui/card";
import { Users, IndianRupee, FolderKanban, UserCheck, Clock, CheckCircle } from "lucide-react";
import { getAllCallers, getPendingCallers } from "@/lib/users";
import { getAllCustomers, getPendingCustomers } from "@/lib/customers";
import { getAllProjects, getEstimateProjects } from "@/lib/projects";
import { getTotalRevenue, getAllTransactions } from "@/lib/transactions";
import { formatCurrency, formatDate, PROJECT_STATUS_COLORS, TIER_COLORS, TIER_LABELS } from "@/lib/constants";
import { User, Customer, Project, Transaction } from "@/types";
import { cn } from "@/lib/utils";

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalCallers: 0,
    totalRevenue: 0,
    totalCustomers: 0,
    totalProjects: 0,
    pendingCallers: 0,
    pendingCustomers: 0,
    pendingProjects: 0,
  });
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([]);
  const [topCallers, setTopCallers] = useState<{ caller: User; revenue: number }[]>([]);

  useEffect(() => {
    const load = async () => {
      const [callers, pending, customers, pendingC, projects, pendingP, revenue, txns] =
        await Promise.all([
          getAllCallers(),
          getPendingCallers(),
          getAllCustomers(),
          getPendingCustomers(),
          getAllProjects(),
          getEstimateProjects(),
          getTotalRevenue(),
          getAllTransactions(),
        ]);

      setStats({
        totalCallers: callers.length,
        totalRevenue: revenue,
        totalCustomers: customers.length,
        totalProjects: projects.length,
        pendingCallers: pending.length,
        pendingCustomers: pendingC.length,
        pendingProjects: pendingP.length,
      });

      setRecentTransactions(
        txns.sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 6)
      );

      // Calculate top callers
      const callerRevMap: Record<string, number> = {};
      txns.forEach((t) => {
        callerRevMap[t.collected_by] = (callerRevMap[t.collected_by] ?? 0) + t.amount;
      });
      const top = callers
        .map((c) => ({ caller: c, revenue: callerRevMap[c.id] ?? 0 }))
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5);
      setTopCallers(top);

      setLoading(false);
    };
    load();
  }, []);

  if (loading) return <LoadingPage />;

  return (
    <div>
      <Header title="Admin Dashboard" subtitle="DoorKnob system overview" />

      <div className="p-6 space-y-6">
        {/* Alerts */}
        {(stats.pendingCallers > 0 || stats.pendingCustomers > 0 || stats.pendingProjects > 0) && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.pendingCallers > 0 && (
              <div className="flex items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
                <Clock className="h-4 w-4 text-amber-600 shrink-0" />
                <p className="text-sm text-amber-700">
                  <strong>{stats.pendingCallers}</strong> caller{stats.pendingCallers > 1 ? "s" : ""} pending approval
                </p>
              </div>
            )}
            {stats.pendingCustomers > 0 && (
              <div className="flex items-center gap-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3">
                <Clock className="h-4 w-4 text-blue-600 shrink-0" />
                <p className="text-sm text-blue-700">
                  <strong>{stats.pendingCustomers}</strong> customer{stats.pendingCustomers > 1 ? "s" : ""} to verify
                </p>
              </div>
            )}
            {stats.pendingProjects > 0 && (
              <div className="flex items-center gap-3 rounded-lg border border-purple-200 bg-purple-50 px-4 py-3">
                <Clock className="h-4 w-4 text-purple-600 shrink-0" />
                <p className="text-sm text-purple-700">
                  <strong>{stats.pendingProjects}</strong> project estimate{stats.pendingProjects > 1 ? "s" : ""} to review
                </p>
              </div>
            )}
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            title="Total Callers"
            value={stats.totalCallers}
            subtitle={`${stats.pendingCallers} pending`}
            icon={<Users className="h-5 w-5" />}
            colorClass="text-blue-600 bg-blue-50"
          />
          <StatCard
            title="Total Revenue"
            value={formatCurrency(stats.totalRevenue)}
            subtitle="All time"
            icon={<IndianRupee className="h-5 w-5" />}
            colorClass="text-green-600 bg-green-50"
          />
          <StatCard
            title="Total Customers"
            value={stats.totalCustomers}
            subtitle={`${stats.pendingCustomers} pending`}
            icon={<UserCheck className="h-5 w-5" />}
            colorClass="text-purple-600 bg-purple-50"
          />
          <StatCard
            title="Total Projects"
            value={stats.totalProjects}
            subtitle={`${stats.pendingProjects} estimates`}
            icon={<FolderKanban className="h-5 w-5" />}
            colorClass="text-orange-600 bg-orange-50"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Recent Transactions */}
          <div className="rounded-xl border border-gray-200 bg-white">
            <div className="p-5 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900">Recent Transactions</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {recentTransactions.length === 0 ? (
                <p className="p-5 text-sm text-gray-400 text-center">No transactions yet</p>
              ) : (
                recentTransactions.map((t) => (
                  <div key={t.id} className="flex items-center justify-between px-5 py-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{formatCurrency(t.amount)}</p>
                      <p className="text-xs text-gray-400 capitalize">{t.mode} · {formatDate(t.created_at)}</p>
                    </div>
                    <p className="text-xs font-medium text-purple-600">
                      +{formatCurrency(t.commission_amount)} comm.
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Top Callers */}
          <div className="rounded-xl border border-gray-200 bg-white">
            <div className="p-5 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900">Top Callers</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {topCallers.length === 0 ? (
                <p className="p-5 text-sm text-gray-400 text-center">No callers yet</p>
              ) : (
                topCallers.map(({ caller, revenue }, i) => (
                  <div key={caller.id} className="flex items-center gap-3 px-5 py-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-700 text-xs font-bold shrink-0">
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{caller.name}</p>
                      <div className="flex items-center gap-1.5">
                        <span className={cn(
                          "inline-flex items-center rounded-full border px-1.5 py-0 text-xs font-medium capitalize",
                          TIER_COLORS[caller.tier]
                        )}>
                          {caller.tier}
                        </span>
                        <span className={cn(
                          "text-xs",
                          caller.is_approved ? "text-green-600" : "text-amber-600"
                        )}>
                          {caller.is_approved ? "Active" : "Pending"}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{formatCurrency(revenue)}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
