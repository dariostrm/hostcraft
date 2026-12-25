import { Router } from 'express';
import { getServers } from './getServers.ts';

export const serversRouter = Router();

// Paths are relative to /api/v1/servers (set in app.ts)
serversRouter.get('/', getServers);
