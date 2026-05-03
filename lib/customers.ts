import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
} from "firebase/firestore";
import { db } from "./firebase";
import { Customer, CustomerStatus } from "@/types";

const COL = "customers";

export async function getCustomersByCallerId(callerId: string): Promise<Customer[]> {
  const q = query(collection(db, COL), where("created_by", "==", callerId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Customer));
}

export async function getAllCustomers(): Promise<Customer[]> {
  const snap = await getDocs(collection(db, COL));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Customer));
}

export async function getPendingCustomers(): Promise<Customer[]> {
  const q = query(collection(db, COL), where("status", "==", "pending"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Customer));
}

export async function getCustomerById(id: string): Promise<Customer | null> {
  const snap = await getDoc(doc(db, COL, id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Customer;
}

export async function checkPhoneExists(phone: string): Promise<boolean> {
  const q = query(collection(db, COL), where("phone", "==", phone));
  const snap = await getDocs(q);
  return !snap.empty;
}

export async function addCustomer(
  data: Omit<Customer, "id" | "status" | "created_at">
): Promise<Customer> {
  const payload = {
    ...data,
    status: "pending" as CustomerStatus,
    created_at: new Date().toISOString(),
  };
  const ref = await addDoc(collection(db, COL), payload);
  return { id: ref.id, ...payload };
}

export async function updateCustomerStatus(
  id: string,
  status: CustomerStatus
): Promise<void> {
  await updateDoc(doc(db, COL, id), { status });
}

export async function deleteCustomer(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id));
}

export async function getVerifiedCustomerCountForCaller(
  callerId: string
): Promise<number> {
  const q = query(
    collection(db, COL),
    where("created_by", "==", callerId),
    where("status", "==", "verified")
  );
  const snap = await getDocs(q);
  return snap.size;
}
