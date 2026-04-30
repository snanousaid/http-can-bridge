import express, { Request, Response } from 'express';
import { sendOpen } from './can-gateway';
import { HTTP_PORT } from './config';

export function startHttpServer(): void {
  const app = express();
  app.use(express.json());

  app.post('/open', (_req: Request, res: Response) => {
    try {
      sendOpen();
      res.json({ ok: true });
    } catch (e) {
      console.error('open error:', (e as Error).message);
      res.status(500).json({ error: (e as Error).message });
    }
  });

  app.listen(HTTP_PORT, () => {
    console.log(`HTTP server listening on port ${HTTP_PORT}`);
  });
}
