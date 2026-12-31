import {
  createServer,
  IncomingMessage,
  Server,
  ServerResponse,
} from 'node:http';
import { routeHandler } from './routes/route.js';

const body = 'Hello Server!';

const server: Server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    routeHandler(req, res);
  },
);

server.listen(4000, () => {
  console.log('Server is running on http://localhost:4000');
});
