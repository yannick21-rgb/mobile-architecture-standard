# React Native / Expo spécificités

## Structure

- `src/app` ou `src/navigation` : composition/routes.
- `src/features/<feature>/{domain,data,ui}` : quand la frontière est justifiée.
- `src/shared/{ui,theme,storage,network,util}` : commun réellement réutilisé.
- `src/services` : intégrations externes (auth, notifications, CSV).
- `src/utils` : fonctions pures testables.

Éviter un `services` qui contient tout et un `utils` devenu dépotoir.

## État

- État UI local : useState/useReducer dans le composant/hook.
- Serveur : TanStack Query si backend ; clés stables, invalidation, pagination.
- Global : Zustand pour un état client réellement partagé ; éviter le global par défaut.
- Ne pas mettre l'API brute dans un store global ; séparer requête/cache et état UI.

## Stockage

- AsyncStorage : petit key-value, simple ; pas de secrets, pas de gros volumes/requêtes.
- MMKV : rapide key-value ; vérifier thread-safety/sauvegardes/version natives.
- SQLite/Realm : données structurées/historique ; migrations/complexité.
- SecureStore : tokens/secrets ; pas d'usage comme cache général.
- Prévoir migration/purge/sauvegarde.

## Navigation

- React Navigation v7 (stack/tabs/drawer), routes typées si possible.
- Deep links/restauration : décider quoi restaurer.
- Éviter de passer l'état par des params de navigation ; passer des ids/clés.
- Un feature peut posséder ses écrans ; le registre global reste lisible.

## Tests

- Jest + React Native Testing Library pour composants/hooks.
- Vitest possible selon le setup ; garder la logique pure testée partout.
- E2E : Maestro (simple, UI) ou Detox (RN, plus intégré) ; parcours critiques.
- Test doubles : mocks pour bords, faux repos/implémentations pour le domaine.
- Ne pas tester l'implémentation exacte d'une lib ; tester le comportement.

## Performance

- FlashList/FlatList, keyExtractor, lignes mémoisées, pagination.
- Images : dimensions/resize/cache.
- Animations : Reanimated/worklets ou Animated ; éviter re-render/frame.
- Mesurer : démarrage, frame time, mémoire, bundle.
- Expo Go vs dev build : les modules natifs (Lottie, MMKV, etc.) exigent un dev build, pas Expo Go.

## Bibliothèques

- **React Native Paper** : composants Material, théming ; rapide pour une base cohérente. Vérifier versions/native deps.
- **Tamagui** : UI universelle/compilateur ; intéressant pour design system/performance, plus complexe.
- **NativeWind** : styling Tailwind, pas des composants ; utile si l'équipe connaît Tailwind ; attention à la cohérence/build.
- Ne pas empiler plusieurs moteurs de style/UI sans nécessité.

## Modules natifs / build

- Expo Go : pas de modules natifs custom ; limité aux SDK compatibles.
- Dev build : nécessaire pour un module natif (Lottie, MMKV, etc.) ; build APK/IPA, signing, CI.
- Un build APK bloqué (SDK/build-tools) ne doit pas être présenté comme vérifié : dire ce qui manque.

## Pièges

- Mettre des secrets dans AsyncStorage ou le bundle.
- Utiliser un store global pour chaque bouton.
- Copier une structure web/desktop sans adapter le mobile.
- Faire confiance à un template obsolète (versions RN/Expo).
- Utiliser un E2E seul sans tests unitaires des règles métier.