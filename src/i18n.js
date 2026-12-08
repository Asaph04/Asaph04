import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STR = {
  fr: {
    tagline: 'Covoiturage entre voisins, de Brampton à Toronto.',
    signIn: 'Se connecter', signUp: 'Créer un compte', switchToUp: 'Pas encore de compte ? Créer un compte',
    switchToIn: 'Déjà membre ? Se connecter', firstName: 'Prénom', email: 'Courriel', password: 'Mot de passe (6 caractères minimum)',
    authErr: 'Connexion impossible. Vérifiez le courriel et le mot de passe.',
    'name': 'Entrez votre prénom.',
    'auth/operation-not-allowed': 'La connexion par courriel n’est pas activée dans Firebase (Authentication > Méthode de connexion).',
    'auth/configuration-not-found': 'Authentication n’est pas encore activé dans la console Firebase (Authentication > Commencer).',
    'auth/weak-password': 'Mot de passe trop court : 6 caractères minimum.',
    'auth/invalid-email': 'Adresse courriel invalide.',
    'auth/email-already-in-use': 'Ce courriel a déjà un compte. Touchez « Déjà membre ? Se connecter ».',
    'auth/invalid-credential': 'Courriel ou mot de passe incorrect.',
    'auth/network-request-failed': 'Pas de connexion Internet, ou Firebase est injoignable.',
    'auth/invalid-api-key': 'Clé Firebase invalide dans src/firebase.js.',
    'permission-denied': 'Compte créé, mais Firestore refuse l’écriture : vérifiez que les règles sont publiées.',
    search: 'Rechercher', publish: 'Publier', mine: 'Mes trajets', profile: 'Profil',
    where: 'Où allez-vous ?', from: 'Départ', to: 'Arrivée', date: 'Date (AAAA-MM-JJ)', anyDate: 'Toutes les dates',
    results: (n) => `${n} trajet${n > 1 ? 's' : ''} disponible${n > 1 ? 's' : ''}`,
    none: 'Aucun trajet pour cette recherche.', loading: 'Chargement…',
    time: 'Heure de départ (HH:MM)', arr: 'Arrivée prévue (HH:MM)', seats: 'Places offertes (1 à 4)', price: 'Prix par place ($)',
    car: 'Véhicule', notes: 'Point de rendez-vous et détails', women: 'Passagères seulement', publishBtn: 'Publier le trajet',
    published: 'Trajet publié.', fill: 'Remplissez le départ, l’arrivée, la date et l’heure au bon format.',
    left: (n) => `${n} place${n > 1 ? 's' : ''}`, full: 'Complet', book: 'Réserver une place', cancel: 'Annuler ma réservation',
    booked: 'Place réservée.', yours: 'C’est votre trajet.', del: 'Supprimer ce trajet', passengers: 'Passagers', noPas: 'Aucun passager.',
    chat: 'Messages du trajet', chatPh: 'Écrire un message…', chatOnly: 'Réservez une place pour écrire au conducteur.',
    asDriver: 'Je conduis', asRider: 'Je suis passager', noneMine: 'Aucun trajet pour le moment.',
    pay: 'Paiement en personne au conducteur pour l’instant.', err: 'Une erreur est survenue. Réessayez.',
    logout: 'Se déconnecter', language: 'Langue', womenTag: 'Passagères seulement', send: 'Envoyer',
  },
  en: {
    tagline: 'Carpooling with neighbours, from Brampton to Toronto.',
    signIn: 'Sign in', signUp: 'Create an account', switchToUp: 'No account yet? Create one',
    switchToIn: 'Already a member? Sign in', firstName: 'First name', email: 'Email', password: 'Password (6 characters minimum)',
    authErr: 'Could not sign in. Check your email and password.',
    'name': 'Enter your first name.',
    'auth/operation-not-allowed': 'Email sign-in is not enabled in Firebase (Authentication > Sign-in method).',
    'auth/configuration-not-found': 'Authentication is not set up yet in the Firebase console (Authentication > Get started).',
    'auth/weak-password': 'Password too short: 6 characters minimum.',
    'auth/invalid-email': 'Invalid email address.',
    'auth/email-already-in-use': 'This email already has an account. Tap “Already a member? Sign in”.',
    'auth/invalid-credential': 'Wrong email or password.',
    'auth/network-request-failed': 'No Internet connection, or Firebase can’t be reached.',
    'auth/invalid-api-key': 'Invalid Firebase key in src/firebase.js.',
    'permission-denied': 'Account created, but Firestore refused the write: check that the rules are published.',
    search: 'Search', publish: 'Offer', mine: 'My trips', profile: 'Profile',
    where: 'Where are you going?', from: 'From', to: 'To', date: 'Date (YYYY-MM-DD)', anyDate: 'Any date',
    results: (n) => `${n} ride${n > 1 ? 's' : ''} available`,
    none: 'No rides match.', loading: 'Loading…',
    time: 'Departure time (HH:MM)', arr: 'Estimated arrival (HH:MM)', seats: 'Seats offered (1 to 4)', price: 'Price per seat ($)',
    car: 'Vehicle', notes: 'Meeting point and details', women: 'Women passengers only', publishBtn: 'Offer the ride',
    published: 'Ride offered.', fill: 'Fill in from, to, date and time in the right format.',
    left: (n) => `${n} seat${n > 1 ? 's' : ''}`, full: 'Full', book: 'Book a seat', cancel: 'Cancel my booking',
    booked: 'Seat booked.', yours: 'This is your ride.', del: 'Delete this ride', passengers: 'Passengers', noPas: 'No passengers.',
    chat: 'Ride messages', chatPh: 'Write a message…', chatOnly: 'Book a seat to message the driver.',
    asDriver: 'I’m driving', asRider: 'I’m a passenger', noneMine: 'No trips yet.',
    pay: 'Pay the driver in person for now.', err: 'Something went wrong. Please try again.',
    logout: 'Sign out', language: 'Language', womenTag: 'Women only', send: 'Send',
  },
};

const Ctx = createContext({ lang: 'fr', t: (k) => k, setLang: () => {} });

export function LangProvider({ children }) {
  const [lang, setLangState] = useState('fr');
  useEffect(() => { AsyncStorage.getItem('lang').then((l) => l && setLangState(l)).catch(() => {}); }, []);
  const setLang = (l) => { setLangState(l); AsyncStorage.setItem('lang', l).catch(() => {}); };
  const t = (k) => STR[lang][k] ?? k;
  return <Ctx.Provider value={{ lang, t, setLang }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);

export function fmtDate(s, lang) {
  if (!s) return '';
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-CA', { weekday: 'long', day: 'numeric', month: 'long' });
}
export function fmtTime(s, lang) {
  if (!s) return '';
  const [h, m] = s.split(':');
  return lang === 'fr' ? `${Number(h)} h ${m}` : `${((Number(h) + 11) % 12) + 1}:${m} ${Number(h) < 12 ? 'a.m.' : 'p.m.'}`;
}
