// import { PrismaClient } from "@prisma/client";

// if (process.env.NODE_ENV !== "production") {
//   if (!global.prismaGlobal) {
//     global.prismaGlobal = new PrismaClient();
//   }
// }

// const prisma = global.prismaGlobal ?? new PrismaClient();

// export default prisma;

// db.server.js (সঠিকভাবে লেখা)
import { PrismaClient } from "@prisma/client";

let db;

if (!global.__db) {
  global.__db = new PrismaClient();
}

db = global.__db;

export { db as prisma };


