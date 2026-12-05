import { Router } from 'express';
import { prisma } from '../lib/prisma.js';

const router = Router();

router.get('/', async (req, res) => {
  let db = 'ok';
  try {
    await prisma.user.count();
  } catch {
    db = 'down';
  }

  const healthy = db === 'ok';
  res.status(healthy ? 200 : 503).json({
    status: healthy ? 'ok' : 'degraded',
    db,
    time: new Date().toISOString(),
  });
});

export default router;
