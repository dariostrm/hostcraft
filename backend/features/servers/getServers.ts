import type { Request, Response } from 'express';
import * as serversDb from './servers.db.ts';

export function getServers(req: Request, res: Response) {
  res.json(serversDb.getServers());
}
