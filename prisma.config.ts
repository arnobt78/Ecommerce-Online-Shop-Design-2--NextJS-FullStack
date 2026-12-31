// Prisma 8 config. Loads DATABASE_URL from .env and emits the contract into lib/prisma.
import "dotenv/config";
import { definePrismaConfig } from "prisma/config";
import {
  defineConfig,
  postgres18,
  postgresDriver,
  prisma7Schema,
} from "@prisma/orm-postgres/config";

export default definePrismaConfig({
  orm: defineConfig({
    contract: prisma7Schema("prisma/schema.prisma", {
      requiredCapabilities: [...postgres18, ...postgresDriver],
    }),
    output: "lib/prisma",
    db: {
      connection: process.env["DATABASE_URL"],
    },
  }),
});
