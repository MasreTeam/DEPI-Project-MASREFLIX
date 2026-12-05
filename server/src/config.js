import 'dotenv/config';

const isProd = process.env.NODE_ENV === 'production';
const jwtSecret = (process.env.JWT_SECRET ?? '').trim();

if (!jwtSecret) {
  throw new Error('JWT_SECRET is missing. Copy server/.env.example to server/.env and set it.');
}
if (isProd && jwtSecret.length < 32) {
  throw new Error('JWT_SECRET must be at least 32 characters in production.');
}

export const config = {
  port: Number(process.env.PORT ?? 3001),
  isProd,
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '24h',
  corsOrigins: (process.env.CORS_ORIGINS ?? 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
};
