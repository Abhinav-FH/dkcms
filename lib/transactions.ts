import {
  collection,
  doc,
  getDocs,
  addDoc,
  query,
  where,
} from "firebase/firestore";
import { db } from "./firebase";
import { Transaction, PaymentMode } from "@/types";
import { getCommissionRate } from "./constants";
import { getUserById } from "./users";

const COL = "transactions";

export async function getTransactionsByCallerId(callerId: string): Promise<Transaction[]> {
  const q = query(collection(db, COL), where("collected_by", "==", callerId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Transaction));
}

export async function getAllTransactions(): Promise<Transaction[]> {
  const snap = await getDocs(collection(db, COL));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Transaction));
}

export async function getTransactionsByProjectId(projectId: string): Promise<Transaction[]> {
  const q = query(collection(db, COL), where("project_id", "==", projectId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Transaction));
}

export async function addTransaction(data: {
  project_id: string;
  customer_id: string;
  amount: number;
  mode: PaymentMode;
  collected_by: string;
  notes: string;
}): Promise<Transaction> {
  // Fetch caller tier to compute commission client-side
  // Cloud Function will also compute this as a trigger
  const caller = await getUserById(data.collected_by);
  const tier = caller?.tier ?? "bronze";
  const commission_rate = getCommissionRate(tier);
  const commission_amount = Math.round(data.amount * commission_rate);

  const payload: Omit<Transaction, "id"> = {
    ...data,
    commission_rate,
    commission_amount,
    created_at: new Date().toISOString(),
  };

  const ref = await addDoc(collection(db, COL), payload);
  return { id: ref.id, ...payload };
}

export async function getTotalRevenueForCaller(callerId: string): Promise<number> {
  const txns = await getTransactionsByCallerId(callerId);
  return txns.reduce((sum, t) => sum + t.amount, 0);
}

export async function getTotalCommissionForCaller(callerId: string): Promise<number> {
  const txns = await getTransactionsByCallerId(callerId);
  return txns.reduce((sum, t) => sum + t.commission_amount, 0);
}

export async function getTotalRevenue(): Promise<number> {
  const txns = await getAllTransactions();
  return txns.reduce((sum, t) => sum + t.amount, 0);
}
