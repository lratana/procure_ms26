import { db, storage } from '../firebase'
import {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore'

import { ref as sRef, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage'

// ---------- Procurements (Table 1) ----------
export async function createProcurement(payload) {
  const ref = await addDoc(collection(db, 'procurements'), {
    ...payload,
    created_at: serverTimestamp(),
    updated_at: serverTimestamp(),
  })
  return ref.id
}

export async function updateProcurement(id, payload) {
  await updateDoc(doc(db, 'procurements', id), {
    ...payload,
    updated_at: serverTimestamp(),
  })
}

export async function getProcurement(id) {
  const snap = await getDoc(doc(db, 'procurements', id))
  if (!snap.exists()) return null
  return { id: snap.id, ...snap.data() }
}

export async function listProcurements() {
  const q = query(collection(db, 'procurements'), orderBy('created_at', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function deleteProcurement(id) {
  // NOTE: this deletes only main doc. Subcollections stay unless you delete them too.
  await deleteDoc(doc(db, 'procurements', id))
}

// ---------- Amounts (Table 2 subcollection) ----------
export async function listAmounts(pid) {
  const q = query(collection(db, 'procurements', pid, 'amounts'), orderBy('created_at', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function addAmount(pid, payload) {
  const ref = await addDoc(collection(db, 'procurements', pid, 'amounts'), {
    currency: 'KHR',
    ...payload,
    created_at: serverTimestamp(),
  })
  return ref.id
}

export async function updateAmount(pid, amountId, payload) {
  await updateDoc(doc(db, 'procurements', pid, 'amounts', amountId), payload)
}

export async function deleteAmount(pid, amountId) {
  await deleteDoc(doc(db, 'procurements', pid, 'amounts', amountId))
}

// ---------- Events (Table 3 subcollection) ----------
export async function listEvents(pid) {
  const q = query(collection(db, 'procurements', pid, 'events'), orderBy('event_date', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function addEvent(pid, payload) {
  const ref = await addDoc(collection(db, 'procurements', pid, 'events'), {
    ...payload,
    created_at: serverTimestamp(),
  })
  return ref.id
}

export async function updateEvent(pid, eventId, payload) {
  await updateDoc(doc(db, 'procurements', pid, 'events', eventId), payload)
}

export async function deleteEvent(pid, eventId) {
  await deleteDoc(doc(db, 'procurements', pid, 'events', eventId))
}

// ---------- Documents (Table 4 subcollection) ----------
export async function listDocuments(pid) {
  const q = query(collection(db, 'procurements', pid, 'documents'), orderBy('doc_date', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

// Upload file to Storage, then save metadata in Firestore
export async function uploadDocument(pid, file, meta) {
  const path = `procurements/${pid}/documents/${Date.now()}_${file.name}`
  const fileRef = sRef(storage, path)

  await uploadBytes(fileRef, file)
  const url = await getDownloadURL(fileRef)

  const ref = await addDoc(collection(db, 'procurements', pid, 'documents'), {
    ...meta,
    file_name: file.name,
    file_path: path,
    file_url: url,
    created_at: serverTimestamp(),
  })

  return ref.id
}

export async function updateDocument(pid, docId, payload) {
  await updateDoc(doc(db, 'procurements', pid, 'documents', docId), payload)
}

export async function deleteDocument(pid, docId, file_path) {
  await deleteDoc(doc(db, 'procurements', pid, 'documents', docId))
  if (file_path) {
    try {
      await deleteObject(sRef(storage, file_path))
    } catch (_) {
      // ignore storage delete errors
    }
  }
}
