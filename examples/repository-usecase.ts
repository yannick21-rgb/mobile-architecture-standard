// Exemple de domaine / repository / use case (TypeScript).
// À adapter aux types du projet ; l'objectif est de garder les règles hors UI.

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
  switch (movement.type) {
    case 'entree':
      return movement.quantity;
    case 'sortie':
      return -movement.quantity;
    case 'ajustement':
      return movement.quantity;
  }
}

export function createApplyMovement(repo: StockRepository) {
  return async (movement: Movement): Promise<void> => {
    await repo.addMovement(movement);
  };
}