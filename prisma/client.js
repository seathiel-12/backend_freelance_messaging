import { PrismaClient } from '@prisma/client';

const globalForPrisma = global;

export default prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query', 'info', 'warn', 'error'],
  });

if (process.env.NODE_ENV !== 'production') 
  globalForPrisma.prisma = prisma;