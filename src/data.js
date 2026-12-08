// Accès aux données Firestore.
// Collections :
//   users/{uid}                 { firstName, createdAt }
//   rides/{rideId}              { driver, driverName, from, to, date, time, arr, seats, seatsLeft, price, car, notes, women, createdAt }
//   bookings/{rideId_uid}       { ride, rider, riderName, createdAt }
//   rides/{rideId}/messages/{id} { text, from, fromName, createdAt }
import { useEffect, useState } from 'react';
import {
  collection, doc, onSnapshot, query, where, orderBy, addDoc, setDoc, getDoc,
  runTransaction, serverTimestamp, getDocs, writeBatch,
} from 'firebase/firestore';
import { db } from './firebase';
import { today } from './theme';

export async function saveProfile(uid, firstName) {
  await setDoc(doc(db, 'users', uid), { firstName, createdAt: serverTimestamp() }, { merge: true });
}
export async function getProfile(uid) {
  const s = await getDoc(doc(db, 'users', uid));
  return s.exists() ? s.data() : null;
}

// Trajets à venir, triés par date puis heure.
export function useRides() {
  const [rides, setRides] = useState(null);
  useEffect(() => {
    const q = query(collection(db, 'rides'), where('date', '>=', today()), orderBy('date'));
    return onSnapshot(q, (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
      setRides(list);
    }, () => setRides([]));
  }, []);
  return rides;
}

export function useRide(rideId) {
  const [ride, setRide] = useState(undefined);
  useEffect(() => onSnapshot(doc(db, 'rides', rideId), (s) => setRide(s.exists() ? { id: s.id, ...s.data() } : null)), [rideId]);
  return ride;
}

export function useBookingsForRide(rideId) {
  const [list, setList] = useState([]);
  useEffect(() => onSnapshot(query(collection(db, 'bookings'), where('ride', '==', rideId)),
    (snap) => setList(snap.docs.map((d) => ({ id: d.id, ...d.data() })))), [rideId]);
  return list;
}

export function useMyBookings(uid) {
  const [list, setList] = useState([]);
  useEffect(() => {
    if (!uid) return undefined;
    return onSnapshot(query(collection(db, 'bookings'), where('rider', '==', uid)),
      (snap) => setList(snap.docs.map((d) => d.data().ride)));
  }, [uid]);
  return list;
}

export async function createRide(user, profile, r) {
  return addDoc(collection(db, 'rides'), {
    ...r,
    seatsLeft: r.seats,
    driver: user.uid,
    driverName: profile?.firstName || '',
    createdAt: serverTimestamp(),
  });
}

// Réservation : une transaction retire une place et crée la réservation,
// pour qu'on ne puisse jamais réserver plus de places qu'il n'y en a.
export async function bookSeat(rideId, user, profile) {
  const rideRef = doc(db, 'rides', rideId);
  const bookRef = doc(db, 'bookings', `${rideId}_${user.uid}`);
  await runTransaction(db, async (tx) => {
    const r = await tx.get(rideRef);
    const b = await tx.get(bookRef);
    if (!r.exists()) throw new Error('ride-gone');
    if (b.exists()) return;
    if (r.data().seatsLeft <= 0) throw new Error('full');
    tx.update(rideRef, { seatsLeft: r.data().seatsLeft - 1 });
    tx.set(bookRef, { ride: rideId, rider: user.uid, riderName: profile?.firstName || '', createdAt: serverTimestamp() });
  });
}

export async function cancelSeat(rideId, user) {
  const rideRef = doc(db, 'rides', rideId);
  const bookRef = doc(db, 'bookings', `${rideId}_${user.uid}`);
  await runTransaction(db, async (tx) => {
    const r = await tx.get(rideRef);
    const b = await tx.get(bookRef);
    if (!b.exists()) return;
    if (r.exists()) tx.update(rideRef, { seatsLeft: r.data().seatsLeft + 1 });
    tx.delete(bookRef);
  });
}

export async function deleteRide(rideId) {
  const batch = writeBatch(db);
  const bs = await getDocs(query(collection(db, 'bookings'), where('ride', '==', rideId)));
  bs.forEach((b) => batch.delete(b.ref));
  batch.delete(doc(db, 'rides', rideId));
  await batch.commit();
}

export function useMessages(rideId, enabled) {
  const [list, setList] = useState([]);
  useEffect(() => {
    if (!enabled) return undefined;
    const q = query(collection(db, 'rides', rideId, 'messages'), orderBy('createdAt'));
    return onSnapshot(q, (snap) => setList(snap.docs.map((d) => ({ id: d.id, ...d.data() }))), () => {});
  }, [rideId, enabled]);
  return list;
}

export async function sendMessage(rideId, user, profile, text) {
  await addDoc(collection(db, 'rides', rideId, 'messages'), {
    text, from: user.uid, fromName: profile?.firstName || '', createdAt: serverTimestamp(),
  });
}
