import { test } from 'vitest';
import { stockDelta } from '../src/features/stock/domain/stock';

test('une sortie de 5 réduit le stock de 5', () => {
  expect(stockDelta({ type: 'sortie', quantity: 5 } as any)).toBe(-5);
});

test('une entrée de 5 augmente le stock de 5', () => {
  expect(stockDelta({ type: 'entree', quantity: 5 } as any)).toBe(5);
});

test('un ajustement applique sa variation', () => {
  expect(stockDelta({ type: 'ajustement', quantity: 3 } as any)).toBe(3);
});