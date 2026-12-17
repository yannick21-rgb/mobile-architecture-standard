# Mobile Architecture Standard

Skill pour concevoir, auditer et garder une architecture solide dans une application mobile : React Native/Expo, Flutter, Kotlin/Compose, KMP ou iOS.

Il combine les références d'architecture et de standards (Now in Android, architecture-samples, Ignite, boilerplate RN, catalogue mobile), les bibliothèques UI (React Native Paper, Tamagui, NativeWind), les exemples Flutter et les applications open-source (Kickstarter iOS, Tivi), en gardant une approche pragmatique : la bonne structure est celle qui protège les règles critiques et permet de tester.

## Utilisation

Avec Hermes :

- le skill est disponible dans `~/.hermes/skills/mobile-architecture-standard/` ;
- pour le réutiliser ailleurs, copier `SKILL.md` dans le dossier de skills du profil ;
- les `references/` sont optionnels : ils vont au-delà du skill principal.

Avec un autre outil :

- lire `SKILL.md` ; il est autonome ;
- utiliser les `references/` pour le détail (patterns, RN/Expo, Android/KMP, production, contexte projet).

## Déclencher un usage

Décrire le besoin : nouvel app, refactor, choix d'architecture, offline, tests, CI/CD, sécurité, release, migration d'un app existant. Le skill applique une méthode de décision et distingue ce qui est vérifié de ce qui nécessite un build/appareil.

## Contenu

- `SKILL.md` — le skill principal : principes, ressources, modèle en couches/modules, offline, état, tests, sécurité, performance, accessibilité, CI/CD, décisions, migration, anti-patterns.
- `references/ecosystem.md` — les dépôts et bibliothèques, quoi en prendre, quoi éviter, statut/licence/maintenance.
- `references/architecture-patterns.md` — Clean/VM/MVI, unidirectionnel, feature-first vs couches, modularisation, offline-first, repository/DI.
- `references/rn-expo.md` — spécificités React Native/Expo : structure, état, stockage, navigation, tests, performance, modules natifs/dev build, bibliothèques.
- `references/android-kmp.md` — Now in Android, architecture-samples, Tivi, Kotlin/Compose/KMP : modularisation, Hilt, tests, baseline profiles, statut archivé.
- `references/production-checklist.md` — sécurité, CI/CD, release, observabilité, accessibilité, performance.
- `references/app-context.md` — état actuel du projet de stock, migration progressive, commandes.
- `examples/folder-structure.md` — arborescence feature-first.
- `examples/repository-usecase.ts` — interface de repository, use case, delta de stock.
- `examples/ci.yml` — pipeline CI minimal.
- `examples/stock-use-case.test.ts` — test de règle métier.
- `LICENSE` — licence du contenu original.

## Sources

- https://github.com/awelist/awesome-mobile-development
- https://github.com/android/nowinandroid
- https://github.com/android/architecture-samples
- https://github.com/sohantalukder/react-native-boilerplate
- https://github.com/infinitered/ignite
- https://github.com/callstack/react-native-paper
- https://github.com/tamagui/tamagui
- https://github.com/nativewind/nativewind
- https://github.com/flutter/samples
- https://github.com/kickstarter/ios-oss
- https://github.com/chrisbanes/tivi

Ces dépôts conservent leurs propres licences. Le contenu original de ce dépôt est sous licence MIT ; voir `LICENSE`.

## Mentions

Un skill ne remplace pas un build sur appareil ou une CI réelle. Les tests unitaires et un export web prouvent la compilation/logique, pas l'expérience tactile, le vocal ou les performances sur un téléphone modeste.