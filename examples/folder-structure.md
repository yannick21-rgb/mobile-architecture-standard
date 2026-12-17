# Structure feature-first (exemple)

```
src/
  app/
    navigation/
    providers/
  features/
    products/
      domain/
        model.ts
        rules.ts
        repository.ts
      data/
        dto.ts
        localRepository.ts
        remoteRepository.ts
      ui/
        ProductsScreen.tsx
        ProductCard.tsx
        useProducts.ts
    movements/
      domain/
      data/
      ui/
    stock/
      domain/
        stock.ts
        alerts.ts
      data/
      ui/
    orders/
    settings/
  shared/
    ui/
    theme/
    storage/
    network/
    util/
  test/
```

Règles :

- Le domaine ne dépend pas de RN/HTTP/SDK.
- Le data implémente les interfaces du domaine.
- L'ui consomme des hooks/use cases, pas directement le réseau.
- `shared` ne contient que le commun réel ; sinon monter dans le feature.
- Un feature peut importer un autre feature uniquement si la frontière est explicite et stable ; sinon monter dans `shared`.