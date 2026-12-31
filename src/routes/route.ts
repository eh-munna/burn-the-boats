import { IncomingMessage, ServerResponse } from 'node:http';
import { getProducts } from '../controller/products.controller.js';

export const routeHandler = (req: IncomingMessage, res: ServerResponse) => {
  if (req.method === 'GET' && req.url?.startsWith('/products')) {
    getProducts(req, res);
  }
};
