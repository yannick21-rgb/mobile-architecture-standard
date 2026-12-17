# Production : checklist

## Sécurité (OWASP MASVS/MSTG)

- [ ] Tokens/secrets dans un stockage sécurisé (Keychain/Keystore/SecureStore), pas AsyncStorage/bundle.
- [ ] Pas de clé API secrète dans l'app ; clé publique/limitation côté serveur.
- [ ] TLS ; pinning éventuel avec plan de rotation ; validation des réponses.
- [ ] Authentification/expiration/révocation ; déconnexion/effacement local.
- [ ] Biométrie si nécessaire, sans remplacer un mécanisme d'authentification solide.
- [ ] Chiffrement au repos si nécessaire ; gestion des clés.
- [ ] Obfuscation/anti-debug selon le contexte ; pas de dépendance excessive.
- [ ] Scan dépendances/secrets ; politique de mise à jour.
- [ ] Minimisation des données ; analytics consenti/non intrusif ; pas de PII dans les logs.
- [ ] Tests : accès stockage, logs, exports, injection de secrets.

## CI/CD

- [ ] Lint, typecheck, tests unitaires/intégration sur chaque PR.
- [ ] Build web/APK/IPA selon besoin ; artefact traçable.
- [ ] E2E sur machine virtuelle/appareil pour les parcours critiques.
- [ ] Scan secrets/dépendances.
- [ ] Variables/secrets gérées côté CI, pas dans le repo.
- [ ] Build signé, version/changelog, notes de store.
- [ ] Rollout progressif + surveillance + rollback/feature flag.

## Release

- [ ] Sauvegarde/restauration des données si migration.
- [ ] Migration de schéma testée ; rollback plan.
- [ ] Permissions/notifications vérifiées.
- [ ] Fonts/asset/traductions complets.
- [ ] Test sur appareil/équivalent, pas seulement web.
- [ ] Store metadata/screenshots/politiques à jour.

## Observabilité

- [ ] Crash/performance reporting (privacy-compliant).
- [ ] Logs structurés sans secrets/PII.
- [ ] Métriques d'usage/utilisation, si pertinent.
- [ ] Alertes sur taux d'erreur/crash/démarrage.
- [ ] Capacité à diagnostiquer un problème en production sans exposer les données.

## Performance

- [ ] Démarrage mesuré.
- [ ] Listes/images/animations mesurées sur appareil modeste.
- [ ] Mémoire/fuites/abonnements.
- [ ] Taille du bundle/dépendances.
- [ ] Baseline profiles/Macrobenchmark si Android pertinent.

## Accessibilité

- [ ] Contrastes, cibles 44-48, libellés, focus, ordre.
- [ ] VoiceOver/TalkBack, texte agrandi, mouvement réduit.
- [ ] États/erreurs annoncés.
- [ ] Pas de geste seul.
- [ ] Test manuel, pas seulement automatique.

## Definition of done (feature)

- Règle métier testée ; États loading/error/empty/success/offline ; accessibilité ; perf si pertinent ; pas de secret/PII ; migration/rollback si données ; documentation si choix non évident.