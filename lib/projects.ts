import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  query,
  where,
} from "firebase/firestore";
import { db } from "./firebase";
import { Project, ProjectStatus } from "@/types";

const COL = "projects";

export async function getProjectsByCallerId(callerId: string): Promise<Project[]> {
  const q = query(collection(db, COL), where("caller_id", "==", callerId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Project));
}

export async function getAllProjects(): Promise<Project[]> {
  const snap = await getDocs(collection(db, COL));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Project));
}

export async function getProjectById(id: string): Promise<Project | null> {
  const snap = await getDoc(doc(db, COL, id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Project;
}

export async function getEstimateProjects(): Promise<Project[]> {
  const q = query(collection(db, COL), where("status", "==", "estimate"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Project));
}

export async function addProject(
  data: Omit<Project, "id" | "status" | "final_amount" | "created_at">
): Promise<Project> {
  const payload = {
    ...data,
    status: "estimate" as ProjectStatus,
    final_amount: 0,
    created_at: new Date().toISOString(),
  };
  const ref = await addDoc(collection(db, COL), payload);
  return { id: ref.id, ...payload };
}

export async function updateProjectStatus(
  id: string,
  status: ProjectStatus,
  final_amount?: number
): Promise<void> {
  const update: Partial<Project> = { status };
  if (final_amount !== undefined) update.final_amount = final_amount;
  await updateDoc(doc(db, COL, id), update);
}

export async function getProjectsByCustomerId(customerId: string): Promise<Project[]> {
  const q = query(collection(db, COL), where("customer_id", "==", customerId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Project));
}
