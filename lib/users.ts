import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  query,
  where,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import { User, UserRole, UserTier } from "@/types";
import { ADMIN_EMAILS } from "./constants";

const USERS_COL = "users";

export async function getUserById(uid: string): Promise<User | null> {
  const snap = await getDoc(doc(db, USERS_COL, uid));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as User;
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const q = query(collection(db, USERS_COL), where("email", "==", email));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const d = snap.docs[0];
  return { id: d.id, ...d.data() } as User;
}

export async function createUserDoc(
  uid: string,
  data: { name: string; email: string; phone: string; upi: string }
): Promise<User> {
  const isAdmin = ADMIN_EMAILS.includes(data.email as typeof ADMIN_EMAILS[number]);
  const userDoc: Omit<User, "id"> = {
    name: data.name,
    email: data.email,
    phone: data.phone,
    upi: data.upi,
    role: isAdmin ? "admin" : "caller",
    is_approved: isAdmin,
    is_banned: false,
    tier: "bronze",
    tier_manually_override: false,
    created_at: new Date().toISOString(),
  };
  await setDoc(doc(db, USERS_COL, uid), userDoc);
  return { id: uid, ...userDoc };
}

export async function getAllCallers(): Promise<User[]> {
  const q = query(collection(db, USERS_COL), where("role", "==", "caller"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as User));
}

export async function getPendingCallers(): Promise<User[]> {
  const q = query(
    collection(db, USERS_COL),
    where("role", "==", "caller"),
    where("is_approved", "==", false)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as User));
}

export async function approveCaller(uid: string): Promise<void> {
  await updateDoc(doc(db, USERS_COL, uid), { is_approved: true });
}

export async function banCaller(uid: string, banned: boolean): Promise<void> {
  await updateDoc(doc(db, USERS_COL, uid), { is_banned: banned });
}

export async function updateCallerTier(
  uid: string,
  tier: UserTier,
  manual: boolean = false
): Promise<void> {
  await updateDoc(doc(db, USERS_COL, uid), {
    tier,
    tier_manually_override: manual,
  });
}

export async function updateUserProfile(
  uid: string,
  data: Partial<Pick<User, "name" | "phone" | "upi">>
): Promise<void> {
  await updateDoc(doc(db, USERS_COL, uid), data);
}
