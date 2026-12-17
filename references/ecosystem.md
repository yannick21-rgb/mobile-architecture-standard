# Écosystème : dépôts et bibliothèques

## Comment lire

Ce n'est pas un catalogue à tout lire. Choisir 1-2 références complémentaires selon le besoin, vérifier statut/licence/activité, puis extraire un modèle mental et quelques patterns. Un repo archivé, petit ou récent peut inspirer, mais ne doit pas devenir le socle d'un app produit sans revue.

## Table de travail

| Ressource | Ce que c'est | Ce qu'on en prend | Attention |
| --- | --- | --- | --- |
| awelist/awesome-mobile-development | Catalogue général mobile (plateformes, frameworks, architecture/state, réseau, stockage, tests, CI/CD, perf, sécurité, analytics) | Une carte de domaines et des liens pour creuser | Petit catalogue (5 étoiles, créé en 2026) : vérifier chaque lien, l'activité et la pertinence ; c'est un index, pas une implémentation |
| android/nowinandroid | App Google complète en Kotlin/Jetpack Compose : architecture officielle, modularisation, offline-first, Hilt, test doubles, Material 3, thème dynamique/sombre, layouts adaptatifs, baseline profiles, tests de capture d'écran | Le modèle d'un app Android réel : frontières, modularisation, offline, stratégie de test sans mocks partout, performance | Projet en évolution (WIP), une variante prodRelease sur le Play ; suivre la version/le design, ne pas copier le stack Kotlin pour une app RN |
| android/architecture-samples | Collection Google du même app TODO dans plusieurs variantes d'architecture : Compose, single-activity, ViewModel, Flow/coroutines, repository + local/remote, Hilt, tests unitaires/intégration/E2E, flavors | Comparer les patterns d'architecture et les stratégies de test | Ce n'est pas un template ; l'UI est volontairement simple ; chercher la branche/pattern adapté, pas tout copier |
| sohantalukder/react-native-boilerplate | Template RN/TypeScript : architecture modulaire/Atomic Design, Navigation v7, Zustand + TanStack Query, MMKV, Axios, thème, i18n, Jest/RNTL, ESLint/Prettier/Husky, FlashList, Zod, error boundary | Une forme moderne de structure RN : features, state séparé, tests, qualité de vie | Petit projet (1 étoile, 2025) : vérifier la maintenance, les versions et l'adéquation à Expo/RN cibles ; ne pas importer tout le stack |
| infinitered/ignite | Boilerplate RN/Expo éprouvé depuis 2016 : CLI/générateurs, Navigation v7, Expo, Reanimated, MMKV, Jest, Maestro, cookbook accessibilité/CI/CD | Conventions, générateurs, structure, pratiques de qualité | Code MIT mais marque/assets exclusifs ; vérifier compatibilité Expo/RN et ne pas suivre les versions obsolètes |
| callstack/react-native-paper | Bibliothèque de composants Material Design pour RN, théming, iOS/Android, MIT | Primitives UI cohérentes, accessibilité, gains de vitesse | Ne remplace pas l'architecture ; vérifier la version/les dépendances natives |
| tamagui/tamagui | Style/UI universelle, compilateur optimisant, partage web/RN, MIT | Design system unifié, performance/compilation, partage de code | Courbe d'apprentissage, build/dépendances à vérifier ; pas nécessaire pour une app simple |
| nativewind/nativewind | Styling Tailwind pour RN (compilateur build-time), pas une librairie de composants, MIT | Styles utilitaires cohérents, dark mode, responsive | Vérifier la version (v4/v5), la lisibilité, la cohérence avec les tokens ; ne pas empiler avec un autre moteur de style |
| flutter/samples | Exemples officiels Flutter : animations, formulaires, navigation, testing, design platform, Material 3, MVVM | Idées de patterns et de tests si le projet est Flutter | La plupart sont des quickstarts ; l'ajout de nouveaux samples est suspendu pour une réflexion ; pas une référence pour une app RN |
| kickstarter/ios-oss | App iOS de production, Swift/ReactiveSwift, view models comme mapping pur, tests de snapshot/localisation/accessibilité/analytics, Apache-2.0 | Référence iOS/FRP : tests de view model, snapshots, qualité d'édition | Pas du RN ; le stack FRP/ReactiveSwift peut être lourd ; prendre les principes de test, pas le code |
| chrisbanes/tivi | App TV/Android historique en Kotlin Multiplatform/Compose Multiplatform, architecture unidirectionnelle, modularisation, Apache-2.0 | Référence conceptuelle KMP/unidirectionnel/modularisation | **Archivée en novembre 2024** ; ne pas l'utiliser comme template actif |

## Critères de choix

- Adéquation à la stack (RN/Expo, Flutter, Kotlin, Swift) et à la version.
- Maintenance : dernière release, commits, issues, responsable.
- Licence : code, assets, marque ; les bibliothèques ont souvent des licences séparées.
- Taille du projet : un template peut apporter plus de dépendances que nécessaire.
- Coût d'apprentissage et de build (native modules, compilateurs).
- Capacité à s'adapter à l'existant (migration progressive vs big-bang).

## Ce qu'il ne faut pas faire

- Copier un repo entier dans un app existant sans aligner les versions/permissions.
- Choisir un boilerplate parce qu'il est populaire, sans vérifier qu'il sert ton cas.
- Mélanger plusieurs moteurs de style/UI sans raison.
- Prendre un repo archivé comme source de vérité active.
- Ignorer les assets/marques dans la licence.