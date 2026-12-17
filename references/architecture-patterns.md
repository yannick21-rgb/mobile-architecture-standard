# Patterns d'architecture

## Les grandes options

- **MVC** : séparation simple, souvent mélangée dans les UI frameworks ; utile pour petit, mais les contrôleurs peuvent devenir épais.
- **MVVM** : ViewModel expose un état observable ; la vue le consomme. Bon pour formulaires/UI, mais le ViewModel peut devenir un sac perdu si tout y passe.
- **MVI / unidirectionnel** : actions → réducteur/use case → état → vue. Bon pour prédire l'état et tester les transitions ; plus de discipline.
- **Clean Architecture** : domaine isolé, couches/frontières, dépendances vers l'intérieur. Utile quand il y a plusieurs sources de données/règles complexes ; risque de verbosité pour petit app.
- **Feature-first** : organisation par fonctionnalité ; souvent le meilleur compromis pour RN/Expo.

Il n'y a pas de meilleur pattern absolu : il y a un meilleur compromis pour la taille de l'app, l'équipe et le taux de changement.

## Modèle en couches

```
App / Navigation / composition
        ↓
Presentation (screens, components, hooks)
        ↓
Domain (entities, rules, use cases, repository interfaces)
        ↓
Data (remote/local sources, repository implementations, mapping)
        ↓
Shared (ui/theme, storage, network, analytics, util)
```

Règles :

- Dépendances vers l'intérieur : le domaine ne connaît ni RN ni HTTP ni SQLite.
- La présentation ne doit pas appeler le réseau directement ; elle appelle un use case/hook.
- Le data implémente les interfaces du domaine et traduit DTO ↔ modèle.
- `shared` reste ciblé : `ui`, `theme`, `storage`, `network`, `sync`, `util`. Éviter un `common` qui accumule tout.

## Feature-first vs couches

- Petit app : feature-first. `features/stock/{domain,data,ui}` ; `shared/ui`, `shared/theme`.
- Équipe/large : modularisation avec frontières explicites, dépendances contrôlées, modules plateforme, éventuellement build artefacts séparés.
- Les couches globales (presentation/domain/data) peuvent coexister avec le feature-first : chaque feature a ses couches, le `shared` contient le commun.

Test : si tu peux raisonner sur une fonctionnalité sans ouvrir les autres, la frontière est probablement bonne.

## Flux unidirectionnel

Action → use case/hook → état → vue. Effets aux bords (réseau, persistance, notifications). Éviter :

- mutations d'état dans plusieurs écrans ;
- chaînes de callbacks ;
- logique métier dans le JSX ;
- deux sources de vérité pour le même fait.

Un état dérivé se calcule ; il ne se stocke pas s'il peut être calculé.

## Repository et données

- Interface dans le domaine ; implémentation dans le data.
- DTO ↔ modèle ; ne pas exposer les types HTTP/SDK.
- Une opération réessayable a une clé d'idempotence.
- Le stock est un agrégat dérivé des mouvements : éviter un stock “maison” divergent.
- Si un cache local existe, clarifier provenance/invalidation/conflict.

## Offline-first

Pour une app critique sans réseau :

1. Le local est la source de vérité pour l'usage.
2. Les écritures créent une entrée de file/outbox avec statut.
3. La sync envoie avec idempotence ; le serveur confirme ou rejette.
4. La conflit a une politique explicite (last-write-wins, champ, résolution métier).
5. L'utilisateur voit le statut (pending/synced/failed) et peut réessayer.
6. Les migrations/backup/restore sont testés.

Pour l'app de stock : une vente écrit un mouvement `sortie` + une entrée de sync. Le stock se recalcule. Un rejeu ne doit pas créer deux ventes.

Coût : la sync est un vrai sujet (file, retries, backoff, annulation, conflits, tests). Sans backend, ne pas l'ajouter.

## État

- UI local : formulaire, focus, modal, selection.
- Serveur : cache/requêtes (TanStack Query si backend), clés stables, invalidation.
- Client global : session/preferences/partage réel (Zustand).
- Ne pas dupliquer. Sélectionner. Exposer loading/error/empty/success/offline.

## Injection de dépendances

- Composition manuelle au démarrage ou DI légère.
- Interfaces pour réseau/stockage/analytics/clock.
- Test doubles réalistes ; éviter de mocker tout.
- Pas de service locator implicite ; si context DI, le limiter.

## Modularisation

- Frontières par feature/domaine, pas par technique seule.
- Dépendances explicites ; pas de circularité.
- Modules plateforme quand le code natif/UI diffère.
- Mesurer le coût : plus de modules = plus de build/dépendances ; modulariser quand le besoin est réel.

## Pièges

- Le domaine qui importe React Native/HTTP.
- Un use case par getter, sans logique.
- Un repository qui sait tout et mélange local/distant sans politique.
- Un état global de dépannage.
- Une architecture parfaite pour un app qui ne changera jamais.