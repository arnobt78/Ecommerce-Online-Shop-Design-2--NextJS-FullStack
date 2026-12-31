// Prisma 8 PostgreSQL runtime. Route handlers import `db` to read and write User OTPs.
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "@/lib/prisma/contract";
import contractJson from "@/lib/prisma/contract.json";

export const db = postgres({
  contract: contractFromJson<Contract>(contractJson),
  url: process.env["DATABASE_URL"]!,
});
