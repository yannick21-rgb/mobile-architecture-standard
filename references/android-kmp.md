# Android / Kotlin / KMP

## Now in Android

Référence Google : app complète Kotlin/Jetpack Compose.

- Architecture officielle, modularisation, offline-first.
- Hilt pour l'injection de dépendances.
- Data layer : interfaces, implémentations, local/remote.
- Tests : pas de mocks partout ; implémentations de production remplacées par test doubles via DI/constructeur ; hooks de test.
- UI : Material 3, thème dynamique/sombre, layouts adaptatifs.
- Performance : Macrobenchmark, baseline profiles, metrics Compose compiler.
- Capture d'écran : Roborazzi, comparaison, attention aux plateformes.

À prendre : frontières, modularisation, stratégie de test, offline, performance.
À adapter : le stack Kotlin/Compose n'est pas nécessaire pour une app RN ; les principes oui.

## Android Architecture Samples

Collection du même app TODO dans plusieurs variantes :

- Compose, single-activity, Navigation Compose.
- ViewModel par écran/feature, Flow/coroutines.
- Repository + deux sources (Room local, distant fake).
- Hilt, flavors mock/prod.
- Tests unitaires/intégration/E2E, tests partagés.

Ce n'est pas un template ; l'UI est volontairement simple. À lire pour comparer les patterns et les tests, pas pour copier un squelette.

## Tivi

- App TV/Android historique, Kotlin Multiplatform/Compose Multiplatform, architecture unidirectionnelle, modularisation.
- **Archivée en novembre 2024** : référence conceptuelle, pas un template actif.
- Utile pour comprendre KMP/Compose Multiplatform et l'unidirectionnel ; ne pas copier les détails obsolètes.

## KMP / Compose Multiplatform

- Partager du code entre Android/iOS/desktop, avec des UI partagées possiblement via Compose Multiplatform.
- Le partage n'est pas gratuit : les APIs plateforme, le design, les performances et les dépendances varient.
- Choisir KMP seulement si le partage de code/UI apporte plus que le coût ; pour une app RN, ce n'est pas la stack cible.

## Bonnes pratiques transverses

- Modulariser quand le besoin est réel (équipe, build, indépendance).
- Tester le domaine indépendamment du UI/plateforme.
- Utiliser des test doubles/implémentations de test plutôt que des mocks partout.
- Mesurer le démarrage/perf, pas seulement la correction.
- Vérifier le statut du repo avant de s'appuyer dessus (Tivi archivé).