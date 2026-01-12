import { PrismaClient } from "../generated/prisma/client.js";
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });
export const client = new PrismaClient({ adapter });
//# sourceMappingURL=index.js.map