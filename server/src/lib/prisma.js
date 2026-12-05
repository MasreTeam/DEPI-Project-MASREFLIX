import { PrismaClient } from '@prisma/client';

// Reuse one client across `node --watch` reloads so SQLite handles stay stable.
const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.__masreflixPrisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.__masreflixPrisma = prisma;
}
