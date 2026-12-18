import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

function ensureSslMode(url: string): string {
  if (!url) return url;
  const u = new URL(url);
  if (!u.searchParams.has("sslmode")) {
    u.searchParams.set("sslmode", "require");
  }
  return u.toString();
}

function createPrismaClient() {
  const raw = process.env.POSTGRES_PRISMA_URL || process.env.DATABASE_URL_POOLED || process.env.POSTGRES_URL || process.env.DATABASE_URL || "";
  const connectionString = ensureSslMode(raw);
  const adapter = new PrismaPg(connectionString);
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma || createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
