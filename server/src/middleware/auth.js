import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { prisma } from '../lib/prisma.js';

const unauthorized = (res, message = 'Session is no longer valid.') =>
  res.status(401).json({ error: { message } });

/** Verifies the Bearer JWT, then confirms the user still exists and the token version matches. */
export async function requireAuth(req, res, next) {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');
  if (scheme !== 'Bearer' || !token) return unauthorized(res, 'Authentication required.');

  try {
    const payload = jwt.verify(token, config.jwtSecret);
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user || user.tokenVersion !== payload.tv) return unauthorized(res);

    req.user = { id: user.id, name: user.name, email: user.email };
    return next();
  } catch {
    return unauthorized(res);
  }
}
