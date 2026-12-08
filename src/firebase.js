// Connexion à Firebase (Authentication + Cloud Firestore).
// Remplacez les valeurs ci-dessous par celles de votre projet Firebase :
// console.firebase.google.com > Paramètres du projet > Vos applications > Application Web.
import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyC65scSbN4XFnZWE0JaiJyQXCgBks3lN2Q',
  authDomain: 'momaride-5d31a.firebaseapp.com',
  projectId: 'momaride-5d31a',
  storageBucket: 'momaride-5d31a.firebasestorage.app',
  messagingSenderId: '28937487244',
  appId: '1:28937487244:web:02148d2477afa679990ca9',
};

export const app = initializeApp(firebaseConfig);
// La session reste ouverte entre deux lancements de l'appli.
export const auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
export const db = getFirestore(app);
