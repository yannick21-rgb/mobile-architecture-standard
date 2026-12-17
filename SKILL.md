---
name: mobile-architecture-standard
description: Use when designing or auditing mobile app architecture.
---

# Architecture & standards — applications mobiles

## Principe directeur

L'architecture, c'est l'art de décider où vivent les règles, les données et les effets, pour que le changement reste peu coûteux et le comportement reste vérifiable.

Un système de 5 écrans n'a pas besoin du même squelette qu'une app multi-équipes. La bonne architecture est la plus simple qui protège les invariants critiques (le stock, par exemple) et permet de tester. Un empilement de couches théoriques peut aussi virer à la dette : si rien ne dépend de la couche en dessous et que personne ne change de fournisseur, la séparation n'apporte rien.

Ce skill couvre l'architecture, les standards de qualité, les tests, la sécurité, la performance, l'accessibilité, l'CI/CD et la production pour une app mobile. Il complète le skill `stock-app-design-system`, qui couvre l'UI/UX et les tokens ; les deux se recouperent sur l'accessibilité et la vérification, mais ne se doublent pas.

## Quand l'utiliser

- Construire un nouvel app mobile (React Native/Expo, Flutter, Kotlin/Compose, KMP, iOS).
- Auditer ou refactoriser l'architecture d'un app existant.
- Choisir entre MVP, Clean Architecture, feature-first, modularisation, offline-first.
- Structurer les tests, l'CI/CD, la sécurité et la release.
- Migrer un app simple vers une base plus robuste sans tout réécrire.
- Évaluer un boilerplate ou un repo de référence avant de l'adopter.

## Quand ne pas l'utiliser

- Pour un simple correctif UI : corrige et teste le comportement d'abord.
- Pour un maquette visuelle : `stock-app-design-system`.
- Pour un problème de performance d'animation précis : `animation-performance`.
- Pour un script ou un outil non mobile : les standards CI/qualité s'appliquent, mais le vocabulaire mobile est moins pertinent.

## Les ressources

### Catégories architecture & standards

- `awelist/awesome-mobile-development` — catalogue général iOS/Android/cross-platform : plateformes, frameworks, architecture/state, réseau, stockage, tests, CI/CD, performance, sécurité, analytics. C'est un index, pas une référence d'implémentation. Petit catalogue (5 étoiles, créé en 2026) : vérifier chaque lien et l'activité avant de vous fier.
- `android/nowinandroid` — app Google complète en Kotlin/Jetpack Compose : architecture officielle, modularisation, offline-first, Hilt, test doubles plutôt que mocks, Material 3, thème dynamique/sombre, layouts adaptatifs, baseline profiles/Macrobenchmark, tests de capture d'écran. C'est la référence la plus complète pour un app Android « réel » ; le projet est en évolution (une variante prodRelease est sur le Play Store).
- `android/architecture-samples` — collection Google du même app TODO dans plusieurs variantes d'architecture : Compose, single-activity, ViewModel, Flow/coroutines, repository + local/remote, Hilt, tests unitaires/intégration/E2E, flavors mock/prod. Ce n'est pas un template et l'UI est volontairement simple : à lire pour comparer les patterns, pas copier un squelette.
- `sohantalukder/react-native-boilerplate` — template RN/TypeScript avec architecture modulaire/Atomic Design, React Navigation v7, Zustand + TanStack Query, MMKV, Axios, thème, i18n, Jest/RNTL, ESLint/Prettier/Husky, FlashList, Zod, error boundary. Utile comme forme moderne pour RN ; petit projet (1 étoile), vérifier la maintenance avant de bâtir dessus.
- `infinitered/ignite` — boilerplate RN/Expo éprouvé depuis 2016, avec CLI/générateurs, React Navigation v7, Expo, Reanimated, MMKV, Jest, Maestro, cookbook accessibilité/CI/CD. Bonne source de conventions et de générateurs ; le code est MIT mais la marque/les assets ne le sont pas, et il faut vérifier la compatibilité avec la version d'Expo/RN cible.

### Bibliothèques UI et outils

- `callstack/react-native-paper` — composants Material Design pour RN, théming, iOS/Android, MIT. Bon pour des primitives et une cohérence rapide ; ne laisse pas la bibliothèque décider de ton architecture.
- `tamagui/tamagui` — style/UI universelle, compilateur optimisant, partage de code web/RN, MIT. Pertinent si tu veux un design system unifié et des performances soignées ; courbe d'apprentissage, dépendances natives et build à vérifier.
- `nativewind/nativewind` — styling Tailwind pour RN (compilateur à build), pas une bibliothèque de composants, MIT. Utile pour une écriture utilitaire cohérente ; attention à la lisibilité, à la cohérence avec tes tokens et au build.
- `flutter/samples` — exemples officiels Flutter : animations, formulaires, navigation, testing, design platform, Material 3, MVVM dans `compass_app`. Utiles si le projet est Flutter ; la plupart sont des quickstarts, et l'ajout de nouveaux samples est suspendu pour une réflexion. Pas une référence pour une app RN.

### Applications open-source à étudier

- `kickstarter/ios-oss` — app iOS de production, Swift/ReactiveSwift, view models comme mapping pur entrées/sorties, tests de snapshot/localisation/accessibilité/analytics, Apache-2.0. Référence iOS/FRP ; pas un modèle direct pour RN.
- `chrisbanes/tivi` — app TV/Android historique en Kotlin Multiplatform/Compose Multiplatform, architecture unidirectionnelle, modularisation, Apache-2.0. **Archivée en novembre 2024** : à utiliser comme référence historique/conceptuelle, pas comme template actif.

### Comment utiliser ces ressources

- Prendre 1-2 références complémentaires, pas 10. L'objectif est un modèle mental et des patterns, pas du code copié.
- Vérifier licence, date de dernière mise à jour, statut (actif/archivé), adéquation à ta stack et à ta taille d'équipe.
- Extraire : frontières, flux de données, stratégie de test, gestion de l'offline, observations/CI.
- Adopter les principes, adapter le degré de formalisme à l'app.

## Modèle cible

### Frontières en couches / modules

```
App / Navigation / composition
        ↓
Presentation (screens, composants, hooks, états UI)
        ↓
Domain (entités, règles, use cases, interfaces de repository)
        ↓
Data (sources distantes/locales, implémentations de repository, mapping)
        ↓
Shared (ui/theme, stockage, réseau, analytics, utilitaires)
```

Règles :

- Le domaine ne dépend pas de React Native, du réseau ou d'une base de données. Il exporte des interfaces.
- La présentation consomme des use cases/hooks, pas directement le réseau.
- Le data implémente les interfaces du domaine et traduit DTO ↔ modèle métier.
- Le partage (`shared`) ne doit pas devenir un sac à outils sans frontière ; préférer des modules précis (`ui`, `network`, `storage`, `sync`).

### Feature-first ou couches ?

- Petit app, une équipe : feature-first. Un feature contient son `domain`, son `data`, son `ui`, ses hooks. Le `shared` contient ce qui est réellement réutilisé.
- Plus grand / plusieurs équipes : modularisation avec frontières explicites, dépendances contrôlées, éventuellement modules plateforme.
- Éviter les 6 couches pour 3 écrans. Créer une abstraction quand il y a un changement à supporter, deux implémentations à tester, ou une règle métier non évidente.

### Flux unidirectionnel

Action utilisateur → use case/hook → état → affichage. Les effets (réseau, persistance, notifications) sont aux bords. Éviter les chaînes de callbacks entre écrans et la mutation d'état à plusieurs endroits. Un état = une source de vérité par concern ; les dérivés se calculent.

### Repository et données

- Interface dans le domaine : `ProductRepository`, `StockRepository`.
- Implémentation dans le data : local (AsyncStorage/SQLite/MMKV), distant (API), ou combiné.
- Mapper DTO ↔ domaine ; ne pas exposer des types de SDK/HTTP dans le domaine.
- Une opération métier doit avoir une identité (idempotency key) si elle peut être rejouée.

### Offline-first

Si l'app doit fonctionner sans réseau, le local devient la source de vérité et le réseau est une synchronisation. À concevoir tôt :

- file/outbox des écritures locales, avec statut (pending/synced/failed);
- idempotence pour éviter les doublons (vente/entrée rejouée);
- politique de conflit : last-write-wins, champ gagnant, ou résolution métier explicite;
- retries/backoff, annulation, statut visible pour l'utilisateur;
- migrations de schéma et sauvegarde/restauration;
- reconciliation : le serveur peut-il contredire le local ? comment afficher/annuler?

Pour l'app de stock : une vente écrit un mouvement `sortie` + un enregistrement de synchro. Le stock est dérivé des mouvements ; ne pas stocker un stock “maison” pouvant diverger. Si tu stockes un cache, clarifie sa provenance et sa invalidation.

### Gestion d'état

- État UI local : formulaires, focus, modales.
- État serveur : cache/requêtes (TanStack Query si backend), avec clés stables et invalidation.
- État client global : panier, session, préférences (Zustand) seulement si partagé réellement.
- Ne pas dupliquer la même vérité dans plusieurs stores. Sélectionner ce dont l'écran a besoin.
- États explicites : loading, error, empty, success, disabled, stale/offline.

### Injection de dépendances

- Composition manuelle au démarrage (root container/factory) ou DI légère.
- Interfaces pour les dépendances externes (réseau, stockage, analytics, clock).
- Test doubles réalistes pour les tests ; éviter de mocker tout.
- Pas de service locator global implicite ; si un context DI est utilisé, le limiter.

### Navigation

- Routes typées (paramètres, résultats) quand c'est possible.
- Deep links et restauration d'état : quoi restaurer, quoi refaire.
- Navigation modulaire : un feature peut posséder ses routes ; le registre global reste lisible.
- Ne pas utiliser la navigation comme magasin d'état.

### Stockage

- MMKV : rapide, key-value, adapté aux préférences/cache ; vérifier la synchronisation/le thread-safety et les sauvegardes.
- AsyncStorage : simple, key-value, non adapté à de gros volumes/requêtes complexes ; ne pas y mettre de secrets.
- SQLite/Realm : données structurées, requêtes, historique ; coût de migration/complexité.
- SecureStore/Keychain/Keystore : tokens, secrets, données sensibles. Ne jamais stocker de token en clair dans AsyncStorage.
- Prévoir migrations, purge, chiffrement si nécessaire, et une stratégie de sauvegarde/restauration.

### Réseau

- Client typé, base URL/config, interceptors (auth, retry, logging sécurisé).
- Timeouts, cancellation, retries limités avec backoff, gestion des erreurs normalisées.
- Pagination, caching/ETag, invalidation, conflits offline.
- Ne pas logguer de jetons/PII ; distinguer erreur réseau/serveur/validation.

## Qualité

### Stratégie de test

- Unitaire : domaine, use cases, calculs de stock, règles de seuil, récapitulatifs. C'est là que les bugs coûtent cher.
- Intégration : repository ↔ source locale/distante, mapping, migrations, sync.
- Composant : comportement d'UI, états loading/error/empty, accessibilité (RNTL).
- E2E : parcours critiques (connexion, vendre/entrer, vérifier le stock) avec Maestro/Detox, sur équivalent émulateur/appareil.
- Capture d'écran : optionnel, utile pour la cohérence visuelle ; attention aux plateformes/lichense et aux flottements.
- Préférer tester des comportements et des invariants, pas l'ordre exact des appels de mocks.
- Le modèle de Now in Android (implémentations réelles + test doubles via DI, au lieu de mocks partout) est une bonne défaut : plus de code réel exercé, moins de tests fragiles.

Exemples de commandes :

```bash
# RN/Expo générique
npm test
npm run lint
npm run typecheck
npx expo export --platform web
```

### Sécurité

Référence OWASP MASVS/MSTG (mobile) :

- secrets et tokens dans un stockage sécurisé (Keychain/Keystore/SecureStore), pas dans le bundle ni AsyncStorage ;
- pas de clés API secrètes dans l'app (publier une clé publique/limiter côté serveur) ;
- chiffrement au repos si nécessaire, gestion clés ;
- réseau : TLS, éventuellement pinning (avec plan de rotation), validation des réponses ;
- authentification, expiration, révocation, déconnexion/effacement local ;
- biométrie si nécessaire, ne pas remplacer un mot de passe par un simple toggle ;
- obfuscation/obfuscation des builds, anti-debug selon le contexte ;
- scan de dépendances, politique de mise à jour, vulnérabilités ;
- vie privée : minimisation, consentement, analytics non intrusif ;
- tests : injection de secrets, accès stockage, logs, exports.

### Performance

- Démarrage : minimalisme, isoler le non-critical, Hermes, images, préfetch mesuré.
- Listes : FlashList/FlatList, `keyExtractor`, `getItemLayout` si pertinent, lignes mémoisées, pagination.
- Images : dimensions/resize, cache, éviter les fichiers énormes.
- Animations : Reanimated/worklets ou Animated selon le besoin ; éviter de re-rendre à chaque frame ; respecter le mouvement réduit.
- Mémoire : listes longues, fuites d'abonnements, listeners.
- Mesure : start-up, frame time, mémoire, bundle size ; baseline profiles sur Android si pertinent.
- Ne pas optimiser au hasard : mesurer d'abord.

### Accessibilité

- WCAG 2.2 AA comme référence : contrastes 4.5:1 texte / 3:1 texte grand et composants, cibles 44-48 px, focus, libellés, information non couleur seule.
- VoiceOver/TalkBack, texte agrandi, mouvement réduit, navigation logique.
- Les composants UI doivent exposer états et actions ; ne pas dépendre d'un geste seul.
- L'accessibilité est un critère d'acceptation, pas un polish final.

### CI/CD et release

- Pipeline : lint, typecheck, tests unitaires/intégration, build web/APK/IPA selon besoin, scan dépendances/secrets.
- E2E sur machine virtuelle/appareil pour les parcours critiques ; pas seulement sur un laptop.
- Builds signés, version/changelog, variables/secrets gérés côté CI.
- Distribution : TestFlight/internal testing/Play internal testing, puis staged rollout.
- Surveillance : crash/performance, logs sécurisés, analytics privacy ; alerter sur les taux d'erreur.
- Feature flags si le déploiement doit être reversible ; migrations/rollback testés.
- Sauvegarde avant migration de données ; vérifier la restauration.

## Décisions

| Situation | Choix raisonnable | Pourquoi |
| --- | --- | --- |
| Solo/petite app, 5-10 écrans | Feature-first + composition manuelle + tests unitaires/intégration + CI minimale | Suffisant pour le changement, sans abstraction inutile |
| Équipe plusieurs / app grande | Modularisation, frontières strictes, DI, CI complète, tests par niveaux | Le coût du désordre dépasse le coût de la structure |
| Offline critique | Local-first + outbox/sync + idempotence + politique de conflit | Le réseau n'est pas une garantie ; la donnée doit être utilisable sans lui |
| App lecture/cloud | Cache/serveur + invalidation, éventuellement TanStack Query | Pas besoin d'une écriture offline complète |
| Greenfield RN/Expo | S'appuyer sur un boilerplate/CLI (Ignite, template RN) en adaptant la structure | Gagne du temps, mais vérifier la maintenance et la version |
| App existante simple | Migrer progressivement : domaine/tests d'abord, puis repository/features | Éviter le big-bang et garder l'app utilisable |
| Besoin de composants Material | React Native Paper | Primitives cohérentes, théming, moins d'écriture |
| Besoin de UI unifiée web/RN + performance | Tamagui (si le build/dépendances le permettent) | Compilateur/UI universelle ; coût de complexité |
| Besoin de styles utilitaires | NativeWind (styling seul) | Rapide si l'équipe connaît Tailwind ; pas un remplacement de composants |
| Flutter / KMP / iOS | Choisir selon compétences et besoins ; flutter/samples, Tivi (archivé), Kickstarter (iOS) ne remplacent pas une stratégie RN | La plateforme est une décision produit/équipe, pas un trend |
| Boilerplate | Adopter la structure/conventions, pas nécessairement tout le stack | Un boilerplate peut apporter de la dette si le stack ne sert pas |

## Migration de l'app de stock

Contexte actuel (à vérifier dans le code) :

- `/home/jhpy/gestion de stock`, Expo SDK 58, React Native 0.88, React Navigation, AsyncStorage, SecureStore, notifications.
- Écrans : Accueil, Stock, Mouvements, Bilan, Commandes, Alertes, Paramètres et sous-écrans.
- Store : produits + mouvements, stock dérivé, seuils, ajustements non comptés comme achats/ventes dans les totaux financiers.
- 54 tests unitaires au moment de la création de ce skill ; export web possible ; build APK local bloqué par le SDK/build-tools Android.
- Le design system (`stock-app-design-system`) couvre l'UI/UX ; ce skill se concentre sur les frontières, les tests et la production.

Ordre de migration recommandé, sans big-bang :

1. **Stabiliser les règles métier** : extraire les calculs de stock (delta produit, seuil/alerte, récap, ajustements) dans des fonctions pures + tests. C'est le meilleur rapport valeur/risque.
2. **Introduire des interfaces** : `ProductRepository`, `MovementRepository`, `StockRepository` côté domaine, avec une implémentation locale actuelle. L'UI consomme des hooks/use cases, pas directement AsyncStorage.
3. **Découper par feature** : `features/products`, `features/movements`, `features/stock`, `features/orders`, `features/settings`, avec `domain`/`data`/`ui` là où ça justifie. Garder un `shared` pour le thème/UI/utilitaires.
4. **Ajouter les tests manquants** : stock delta, alerte seuil, exclusion des ajustements des totaux, persistance/reload, erreurs d'écriture.
5. **CI minimale** : lint, typecheck, tests, export web ; puis E2E du parcours vendre/entrer si possible.
6. **Synchronisation** seulement si un backend est réel : outbox, idempotence, conflits, statuts. Sans backend, ne pas compliquer avec un moteur de sync.

À éviter :

- Migrer vers Kotlin/Compose ou KMP uniquement pour « faire pro » : garder RN/Expo si c'est la stack cible.
- Ajouter MMKV/Tamagui/NativeWind/TanStack Query sans besoin ; chaque ajout a un coût de build/complexité.
- Remplacer le stock par un état global sans source de vérité unique.
- Réécrire tout au même temps ; garder les tests et l'export web vert à chaque étape.

## Exemples

### Structure de dossiers (feature-first)

```
src/
  app/                 # composition, providers, navigation
  features/
    products/
      domain/          # entities, rules, repository interfaces
      data/            # DTOs, remote/local, repository impl
      ui/              # screens, components, hooks
    movements/
    stock/
    settings/
  shared/
    ui/                # boutons, cartes, états vides/erreurs
    theme/
    storage/
    network/
    util/
  test/
```

### Domaine / use case (TypeScript)

```ts
export type MovementType = 'entree' | 'sortie' | 'ajustement';

export interface Movement {
  id: string;
  productId: string;
  type: MovementType;
  quantity: number;
  priceUnit?: number;
  createdAt: string;
}

export interface StockRepository {
  getStock(productId: string): Promise<number>;
  addMovement(movement: Movement): Promise<void>;
}

export function stockDelta(movement: Movement): number {
  if (movement.type === 'entree') return movement.quantity;
  if (movement.type === 'sortie') return -movement.quantity;
  return movement.quantity; // ajustement
}

export function createApplyMovement(repo: StockRepository) {
  return async (movement: Movement) => {
    await repo.addMovement(movement);
  };
}
```

### Hook / écran (concept)

```ts
export function useStock(productId: string) {
  // state: loading, error, data
  // charge via repository/hook dédié, expose actions + états
}
```

Le composant affiche loading/error/empty et appelle l'action. Le calcul ne se fait pas dans le JSX.

### CI (GitHub Actions, minimal)

```yaml
name: ci
on: [push, pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test
      - run: npx expo export --platform web
```

Adapte les scripts/noms à ton projet ; l'objectif est de bloquer les régressions avant le merge.

### Test métier

```ts
import { stockDelta } from './stock';

test('une sortie de 5 réduit le stock de 5', () => {
  expect(stockDelta({ type: 'sortie', quantity: 5 } as any)).toBe(-5);
});

test('un ajustement ne compte pas comme vente', () => {
  // test du récap/total, pas seulement du delta
});
```

## Checklists

### Fin d'une feature

- Règle métier testée (unitaire/integration).
- États loading/error/empty/success/offline.
- Accessibilité : libellés, contrastes, cibles, focus, mouvement réduit.
- Performance : liste/rendu/image/animations mesurées si pertinent.
- Pas de secret/PII dans le log/bundle.
- Migration/rollback si données.
- Documentation/décision si un choix non évident.

### PR

- Diff lisible, but explicite, tests ajoutés/mis à jour.
- Pas de changement inutile de formatage/lint.
- Vérifier les parcours touchés, pas seulement les tests.
- Une PR = un objet ; éviter le big-bang non justifié.

### Release

- Sauvegarde/restauration des données si migration.
- Version/changelog, build signé, variables/secrets.
- Tests de fumée sur appareil/équivalent.
- Rollout progressif, surveillance des crashes/erreurs.
- Plan de rollback/feature flag.

### Revue architecture

- Les frontières sont-elles claires et respectées ?
- Le domaine dépend-il de choses trop concrètes ?
- Une seule source de vérité par concern ?
- Les effets sont-ils aux bords ?
- Les critiques sont-elles testées ?
- Le offline/conflit est-il prévu si nécessaire ?
- La complexité est-elle justifiée par le besoin/la taille ?

## Anti-patterns

- L'empilement de couches pour une app sans évolution prévue.
- Un global state pour tout, avec duplication de la vérité.
- Tokens/secrets dans AsyncStorage ou dans le bundle.
- Mocker tout, tester l'implémentation au lieu du comportement.
- E2E uniquement, sans tests unitaires des règles métier.
- Big-bang rewrite / adoption aveugle d'un boilerplate ou d'un upgrade de stack.
- Empiler Tamagui + NativeWind + Paper + état global sans nécessité.
- Ignoring l'offline/conflict/idempotence quand l'action est financière ou de stock.
- Pas de CI, donc détection tardive.
- Confondre architecture et design : les deux compétences différentes.

## Format de sortie

Pour un audit :

| Problème | Impact | Correction | Effort |
| --- | --- | --- | --- |
| ... | ... | ... | ... |

Pour une implémentation :

- Objectif et frontière concernée.
- Ce qui change (fichiers, modules, dépendances).
- Tests/CI ajoutés.
- Ce qui a été vérifié (commandes, parcours, build).
- Ce qui ne peut être vérifié que sur appareil/CI.

Pour une migration :

- Étapes ordonnées, risque à chaque étape, garde-fou (tests/export vert).
- Ne pas tout changer d'un coup.

## Références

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

Vérifier toujours statut, licence, maintenance et adéquation à la stack. Un repo archivé ou un template de 1 étoile peut inspirer, mais ne doit pas devenir le socle d'un app produit sans revue.

## Annexe — carte rapide

| Besoin | Réponse |
| --- | --- |
| Règles de stock fragiles | Fonctions pures + tests unitaires avant toute refonte |
| App simple à moyen | Feature-first, composition manuelle, tests par niveaux, CI minimale |
| Équipe/large | Modularisation, frontières strictes, DI, CI complète |
| Offline critique | Local-first + outbox/idempotence/conflits, dès le départ |
| Backend absent | Pas de moteur de sync lourd ; garder local et simple |
| Besoin de vitesse UI | Paper ou composants cohérents, pas tout réécrire |
| Besoin de design system unifié | Tamagui/compilateur évalués ; NativeWind pour le styling seul |
| App iOS de production | Kickstarter comme référence, pas un modèle RN |
| Android récent | Now in Android / architecture-samples pour les patterns ; Tivi archivé |
| Build APK impossible localement | L'annoncer ; Expo Go/web et dev build quand l'environnement le permet |