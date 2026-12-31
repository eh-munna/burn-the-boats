import { IncomingMessage, ServerResponse } from 'node:http';
import { findProducts } from '../service/products.service.js';

const getProducts = (req: IncomingMessage, res: ServerResponse) => {
  const products = findProducts();
  res.writeHead(200, {
    'Content-Type': 'application/json',
  });
  res.end(products);
};

export { getProducts };
