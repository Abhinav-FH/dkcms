export type UserRole = "admin" | "caller";
export type UserTier = "bronze" | "silver" | "gold";
export type CustomerStatus = "pending" | "verified" | "rejected";
export type ProjectStatus = "estimate" | "verified" | "ongoing" | "completed";
export type PaymentMode = "cash" | "upi" | "bank" | "card";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  upi: string;
  role: UserRole;
  is_approved: boolean;
  is_banned: boolean;
  tier: UserTier;
  tier_manually_override: boolean;
  created_at: string;
}

export interface Customer {
  id: string;
  phone: string;
  name: string;
  business_type: string;
  occupation: string;
  address: string;
  notes: string;
  created_by: string;
  status: CustomerStatus;
  created_at: string;
}

export interface Project {
  id: string;
  customer_id: string;
  caller_id: string;
  status: ProjectStatus;
  estimated_amount: number;
  final_amount: number;
  description: string;
  created_at: string;
  // populated joins
  customer?: Customer;
  caller?: User;
}

export interface Transaction {
  id: string;
  project_id: string;
  customer_id: string;
  amount: number;
  mode: PaymentMode;
  collected_by: string;
  created_at: string;
  commission_rate: number;
  commission_amount: number;
  notes: string;
  // populated joins
  project?: Project;
  customer?: Customer;
}

export interface DashboardStats {
  totalCustomers: number;
  totalRevenue: number;
  totalCommission: number;
  currentTier: UserTier;
}

export interface AdminDashboardStats {
  totalCallers: number;
  totalRevenue: number;
  totalCustomers: number;
  totalProjects: number;
  pendingApprovals: number;
  pendingCustomers: number;
}
