"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Header } from "@/components/layout/header";
import { StatCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/card";
import { LoadingPage } from "@/components/ui/card";
import {
  Users,
  IndianRupee,
  TrendingUp,
  Trophy,
  Clock,
  CheckCircle,
} from "lucide-react";
import { getCustomersByCallerId } from "@/lib/customers";
import { getTotalRevenueForCaller, getTotalCommissionForCaller, getTransactionsByCallerId } from "@/lib/transactions";
import { getProjectsByCallerId } from "@/lib/projects";
import { formatCurrency, TIER_LABELS, TIER_COLORS, COMMISSION_RATES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Transaction, Project, Customer } from "@/types";

export default function CallerDashboardPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalCustomers: 0,
    verifiedCustomers: 0,
    totalRevenue: 0,
    totalCommission: 0,
  });
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([]);
  const [recentProjects, setRecentProjects] = useState<Project[]>([]);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      const [customers, revenue, commission, txns, projects] = await Promise.all([
        getCustomersByCallerId(user.id),
        getTotalRevenueForCaller(user.id),
        getTotalCommissionForCaller(user.id),
        getTransactionsByCallerId(user.id),
        getProjectsByCallerId(user.id),
      ]);

      setStats({
        totalCustomers: customers.length,
        verifiedCustomers: customers.filter((c) => c.status === "verified").length,
        totalRevenue: revenue,
        totalCommission: commission,
      });
      setRecentTransactions(txns.sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 5));
      setRecentProjects(projects.sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 5));
      setLoading(false);
    };
    load();
  }, [user]);

  if (loading) return <LoadingPage />;

  const commissionRate = COMMISSION_RATES[user?.tier ?? "bronze"] * 100;

  return (
    <div>
      <Header
        title={`Welcome, ${user?.name?.split(" ")[0]} 👋`}
        subtitle="Here's your sales overview"
      />

      <div className="p-6 space-y-6">
        {/* Tier Banner */}
        <div className={cn(
          "flex items-center justify-between rounded-xl border p-4",
          TIER_COLORS[user?.tier ?? "bronze"]
        )}>
          <div className="flex items-center gap-3">
            <Trophy className="h-5 w-5" />
            <div>
              <p className="text-sm font-semibold">{TIER_LABELS[user?.tier ?? "bronze"]} Tier</p>
              <p className="text-xs opacity-80">You earn {commissionRate}% commission on every payment</p>
            </div>
          </div>
          <Badge className={TIER_COLORS[user?.tier ?? "bronze"]}>
            {stats.verifiedCustomers} verified customers
          </Badge>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            title="Total Customers"
            value={stats.totalCustomers}
            subtitle={`${stats.verifiedCustomers} verified`}
            icon={<Users className="h-5 w-5" />}
            colorClass="text-blue-600 bg-blue-50"
          />
          <StatCard
            title="Revenue Generated"
            value={formatCurrency(stats.totalRevenue)}
            subtitle="All time"
            icon={<IndianRupee className="h-5 w-5" />}
            colorClass="text-green-600 bg-green-50"
          />
          <StatCard
            title="Commission Earned"
            value={formatCurrency(stats.totalCommission)}
            subtitle={`${commissionRate}% rate`}
            icon={<TrendingUp className="h-5 w-5" />}
            colorClass="text-purple-600 bg-purple-50"
          />
          <StatCard
            title="Current Tier"
            value={TIER_LABELS[user?.tier ?? "bronze"]}
            subtitle={`Verified: ${stats.verifiedCustomers}`}
            icon={<Trophy className="h-5 w-5" />}
            colorClass={
              user?.tier === "gold"
                ? "text-yellow-600 bg-yellow-50"
                : user?.tier === "silver"
                ? "text-slate-500 bg-slate-50"
                : "text-amber-600 bg-amber-50"
            }
          />
        </div>

        {/* Tier Progress */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Tier Progress</h3>
          <div className="grid grid-cols-3 gap-4">
            {(["bronze", "silver", "gold"] as const).map((tier) => {
              const thresholds = { bronze: "0–5", silver: "6–15", gold: "16+" };
              const isActive = user?.tier === tier;
              return (
                <div
                  key={tier}
                  className={cn(
                    "rounded-lg border p-3 text-center transition-all",
                    isActive ? TIER_COLORS[tier] : "bg-gray-50 border-gray-200 text-gray-400"
                  )}
                >
                  <p className="text-xs font-semibold capitalize">{tier}</p>
                  <p className="text-xs mt-0.5 opacity-70">{thresholds[tier]} customers</p>
                  <p className="text-sm font-bold mt-1">
                    {COMMISSION_RATES[tier] * 100}%
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Recent Transactions */}
          <div className="rounded-xl border border-gray-200 bg-white">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900">Recent Transactions</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {recentTransactions.length === 0 ? (
                <p className="p-5 text-sm text-gray-400 text-center">No transactions yet</p>
              ) : (
                recentTransactions.map((t) => (
                  <div key={t.id} className="flex items-center justify-between px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-50">
                        <IndianRupee className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{formatCurrency(t.amount)}</p>
                        <p className="text-xs text-gray-400 capitalize">{t.mode}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium text-purple-600">+{formatCurrency(t.commission_amount)}</p>
                      <p className="text-xs text-gray-400">commission</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Projects */}
          <div className="rounded-xl border border-gray-200 bg-white">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900">Recent Projects</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {recentProjects.length === 0 ? (
                <p className="p-5 text-sm text-gray-400 text-center">No projects yet</p>
              ) : (
                recentProjects.map((p) => {
                  const statusColors: Record<string, string> = {
                    estimate: "text-orange-600 bg-orange-50",
                    verified: "text-blue-600 bg-blue-50",
                    ongoing: "text-purple-600 bg-purple-50",
                    completed: "text-green-600 bg-green-50",
                  };
                  return (
                    <div key={p.id} className="flex items-center justify-between px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50">
                          {p.status === "completed" ? (
                            <CheckCircle className="h-4 w-4 text-blue-600" />
                          ) : (
                            <Clock className="h-4 w-4 text-blue-600" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-800">
                            {formatCurrency(p.estimated_amount)}
                          </p>
                          <p className="text-xs text-gray-400 capitalize">{p.status}</p>
                        </div>
                      </div>
                      <span className={cn("text-xs font-medium px-2 py-1 rounded-full", statusColors[p.status])}>
                        {p.status}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
