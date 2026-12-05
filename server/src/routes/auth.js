import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { config } from '../config.js';
import { prisma } from '../lib/prisma.js';
import { requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';

const router = Router();

const publicUser = (user) => ({ id: user.id, name: user.name, email: user.email });

const signToken = (user) =>
  jwt.sign(
    { sub: user.id, name: user.name, email: user.email, tv: user.tokenVersion },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn },
  );

const emailField = z
  .string()
  .trim()
  .email('Enter a valid email address.')
  .transform((value) => value.toLowerCase());

const signupSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name.').max(80, 'Name is too long.'),
  email: emailField,
  password: z.string().min(8, 'Use at least 8 characters.').max(200, 'Password is too long.'),
});

const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'Enter your password.'),
});

router.post('/signup', validateBody(signupSchema), async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(409).json({ error: { message: 'An account with this email already exists.' } });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({ data: { name, email, passwordHash } });

    return res.status(201).json({ token: signToken(user), user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
});

router.post('/login', validateBody(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    const matches = user ? await bcrypt.compare(password, user.passwordHash) : false;

    if (!user || !matches) {
      return res.status(401).json({ error: { message: 'Invalid email or password.' } });
    }

    return res.json({ token: signToken(user), user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
});

router.get('/me', requireAuth, (req, res) => res.json({ user: req.user }));

// Stateless logout: the client discards the token. A future endpoint can bump tokenVersion.
router.post('/logout', (req, res) => res.status(204).end());

export default router;
