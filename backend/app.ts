import express, { type Express, type Request, type Response } from 'express';
import { serversRouter } from './features/servers/servers.routes.ts';

const app: Express = express();
const port = 3000;
const prefix = '/api/v1';

app.use(express.json()); // parses JSON request bodies, must come before the routes

app.get(`${prefix}/health`, (req: Request, res: Response) => {
  res.send('OK');
});

app.use(`${prefix}/servers`, serversRouter);

app.listen(port, () => {
  console.log(`HostCraft: Backend listening on port ${port}`);
});
