# Contexte projet — Gestion de stock

> État décrit le 2026-12-16. Vérifier le code/commandes avant de s'y fier.

## Projet

- Chemin : `/home/jhpy/gestion de stock`
- App : Gestion de Stock (Expo React Native).
- Stack : Expo SDK 58, React 19, React Native 0.88, React Navigation, AsyncStorage, SecureStore, expo-notifications.
- Conventions : composants fonctionnels, exports nommés, pas de default export, StyleSheet/theme, pas de logique sensible en clair.

## Parcours

Connexion → Accueil → Stock (recherche/filtres) → Détail produit → Modal « Vendre / Entrée » → Confirmation → mise à jour du stock/alerte.

Écrans : Accueil, Stock, Mouvements, Bilan/Recap, Commandes, Alertes, Paramètres + sous-écrans (compte/sécurité, langue/affichage, notifications, import/export, données, scan, inventaire, aide/legal).

## Logique de stock

- Produits + mouvements (entrée/sortie/ajustement) + commandes.
- Stock dérivé des mouvements ; seuils → alertes.
- Ajustements non comptés comme achats/ventes dans les totaux financiers.
- Store/AsyncStorage gère la persistance et les opérations async.
- Une vente/entrée doit mettre à jour stock/alerte/mouvements, fermer le modal et rafraîchir la liste.

## État / tests / build

- 54 tests unitaires au moment de la création de ce skill ; commande `node --test test/*.mjs`.
- Export web : `npx expo export --platform web --output-dir <dir>`.
- Serveur web de vérification : `python3 -m http.server 8083` dans le dossier exporté.
- Expo dev : `npx expo start --lan` ; Expo Go sur téléphone.
- Build APK local : bloqué par SDK Android 37/build-tools absents ; Lottie/natif demanderait un dev build et un env compatible.

## Migration progressive recommandée

1. Extraire les calculs de stock (delta, seuil/alerte, récap, ajustements) en fonctions pures + tests.
2. Introduire des interfaces de repository + implémentation locale ; l'UI consomme des hooks/use cases.
3. Découper par feature (`products`, `movements`, `stock`, `orders`, `settings`) avec domain/data/ui.
4. Ajouter les tests manquants et la CI minimale (lint/typecheck/test/export).
5. E2E du parcours vendre/entrer si possible.
6. Sync seulement si un backend réel : outbox/idempotence/conflits/statuts.

À éviter : migration vers Kotlin/Compose/KMP sans raison ; ajouter MMKV/Tamagui/NativeWind/TanStack Query sans besoin ; big-bang ; perdre les tests/export vert.

## Sources

- `/home/jhpy/design-reference/` : catalogues clonés pour l'étude.
- Skill design system : `stock-app-design-system` (UI/UX/tokens).
- Penpot/Lottie : cf. le skill design system.