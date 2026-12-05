import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    // serverless-safe fallback: never crash Prisma at construction when the
    // local DATABASE_URL env var is absent (e.g. a fresh Vercel instance)
    datasourceUrl: process.env.DATABASE_URL ?? "file:/tmp/custom.db",
    log: ['error', 'warn'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
