# Momaride — application mobile (iPhone et Android)

Application de covoiturage en français et en anglais, construite avec **Expo (React Native)** et **Firebase**.

## Ce que fait cette version (0.1)

- Création de compte et connexion par courriel (Firebase Authentication)
- Recherche de trajets par départ, arrivée et date
- Publication d'un trajet par un conducteur (places, prix, véhicule, point de rendez-vous, option « passagères seulement »)
- Réservation et annulation d'une place, sans jamais dépasser le nombre de places (transaction)
- Messagerie entre le conducteur et ses passagers, pour chaque trajet
- « Mes trajets » : trajets comme conducteur et comme passager
- Changement de langue FR / EN, mémorisé sur le téléphone

## Ce qui reste à faire avant un vrai lancement

| Sujet | À prévoir |
| --- | --- |
| Paiement dans l'appli | Stripe (carte, Apple Pay, Google Pay). Pour l'instant, paiement en personne. |
| Vérification d'identité | Un service comme Persona ou Onfido (pièce d'identité, permis de conduire). |
| Assurance et cadre légal | Vérifier avec un assureur et un avocat les règles de l'Ontario sur le covoiturage à frais partagés. |
| Notifications | Expo Notifications (réservation reçue, nouveau message). |
| Avis et notes | Note du conducteur et des passagers après chaque trajet. |
| Sélecteurs de date et d'heure | Remplacer la saisie AAAA-MM-JJ et HH:MM par des sélecteurs natifs. |
| Icône et écran de démarrage | Ajouter `icon.png` et `splash.png` dans `assets/`, puis les déclarer dans `app.json`. |

## Installation (pour vous ou votre développeur)

1. Installer [Node.js](https://nodejs.org) (version LTS).
2. Dans ce dossier :
   ```
   npm install
   npx expo install --fix
   ```
   La seconde commande aligne les versions des bibliothèques sur celle d'Expo.
3. Créer un projet sur [console.firebase.google.com](https://console.firebase.google.com) :
   - **Authentication** > Méthode de connexion > activer « Adresse e-mail/Mot de passe »
   - **Firestore Database** > Créer une base de données (région `northamerica-northeast2`, Toronto)
   - **Paramètres du projet** > Vos applications > ajouter une application **Web**, puis copier la configuration dans `src/firebase.js`
   - **Firestore Database** > Règles : coller le contenu de `firestore.rules`, puis Publier
4. Lancer l'appli :
   ```
   npx expo start
   ```
   Scanner le code QR avec l'application **Expo Go** sur votre téléphone.

## Publication sur les magasins d'applications

1. Créer un compte Apple Developer et un compte Google Play Console.
2. Installer EAS : `npm install -g eas-cli`, puis `eas login`.
3. `eas build --platform all` pour construire les applications.
4. `eas submit` pour les envoyer à l'App Store et à Google Play.

## Organisation du code

```
App.js                 navigation (connexion, onglets, détail d'un trajet)
src/firebase.js        configuration Firebase (à remplir)
src/data.js            lecture et écriture des trajets, réservations et messages
src/session.js         utilisateur connecté et son profil
src/i18n.js            textes en français et en anglais
src/theme.js           couleurs, lieux suggérés, date du jour
src/components/UI.js   champs, boutons, carte de trajet
src/screens/           écrans : connexion, recherche, publication, détail, mes trajets
firestore.rules        règles de sécurité de la base de données
```

## Structure des données (Firestore)

| Collection | Contenu |
| --- | --- |
| `users/{uid}` | prénom |
| `rides/{id}` | conducteur, départ, arrivée, date, heures, places, places libres, prix, véhicule, notes |
| `rides/{id}/messages/{id}` | messages du trajet |
| `bookings/{trajet}_{passager}` | réservation d'une place |
