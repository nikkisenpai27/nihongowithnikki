import { PrismaClient } from "@prisma/client";

/**
 * Prisma singleton — one client per process. In dev, next hot-reloads
 * modules, so we hang the client off globalThis to avoid exhausting
 * SQLite connections across reloads (the official Next.js pattern).
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["error", "warn"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
