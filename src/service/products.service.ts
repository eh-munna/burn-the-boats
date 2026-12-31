import { readFileSync } from 'node:fs';

const findProducts = () => {
  const productsPath = new URL('../../src/data/products.json', import.meta.url);
  const products = readFileSync(productsPath, 'utf-8');
  return products;
};

export { findProducts };
