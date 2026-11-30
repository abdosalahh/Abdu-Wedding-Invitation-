import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";

import { db } from "./config";


export async function getWedding(slug) {

  const weddingRef = doc(db, "weddings", slug);

  const weddingSnap = await getDoc(weddingRef);


  if (!weddingSnap.exists()) {
    return null;
  }


  return {
    id: weddingSnap.id,
    ...weddingSnap.data(),
  };

}



export async function addWish({
  weddingId,
  name,
  message
}) {

  await addDoc(
    collection(db, "wishes"),
    {
      weddingId,
      name,
      message,
      createdAt: serverTimestamp(),
    }
  );

}



export async function getWishes(weddingId) {

  // Filter only (no orderBy) so no composite index is needed; sort below.
  const q = query(
    collection(db, "wishes"),
    where("weddingId", "==", weddingId)
  );


  const snapshot = await getDocs(q);


  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }))
    .sort((a, b) => (b.createdAt?.toMillis?.() ?? Date.now()) - (a.createdAt?.toMillis?.() ?? Date.now()));

}
