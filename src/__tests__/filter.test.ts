import { matchesTags, filterProducts } from '../utils/filter';

describe('filter utils', () => {
  const products = [
    { id: 1, tags: ['salud', 'suplementos'] },
    { id: 2, tags: ['hogar', 'cocina'] },
    { id: 3 },
  ];

  test('matches when no selected tags', () => {
    expect(matchesTags(products[0], [])).toBe(true);
  });

  test('matches OR semantics', () => {
    expect(matchesTags(products[0], ['salud'])).toBe(true);
    expect(matchesTags(products[0], ['cocina'])).toBe(false);
  });

  test('filterProducts filters correctly', () => {
    const res = filterProducts(products, ['salud']);
    expect(res.map((p) => p.id)).toEqual([1]);
  });

  test('products without tags behave as expected', () => {
    const res = filterProducts(products, ['salud']);
    expect(res.find((p) => p.id === 3)).toBeUndefined();
  });
});
