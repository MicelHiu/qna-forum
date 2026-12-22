import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "generated/prisma/client";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ 
    adapter,
});

async function main() {
    console.log("🌱 Start seeding.....");

    /* users */
    await prisma.users.createMany({
        data: [
            {
                "id": "U001",
                "username": "johndoe",
                "email": "johndoe@example.com",
                "password_hash": "$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjIQG8.RMG",
                "created_at": "2026-04-20T10:00:00Z"
            },
            {
                "id": "U002",
                "username": "janedoe",
                "email": "jane@example.com",
                "password_hash": "$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjIQG8.RMG",
                "created_at": "2026-04-21T14:30:00Z"
            }
        ],
        skipDuplicates: true,
    });

    await prisma.threads.createMany({
        data: [
            {
                "id": "T101",
                "user_id": "U001",
                "title": "How do I set up environment variables in Node.js?",
                "content": "I am new to backend development and confused about how to hide my API keys. Could someone explain how to use dotenv?",
                "created_at": "2026-04-22T08:15:00Z",
                "updated_at": "2026-04-22T08:15:00Z"
            },
            {
                "id": "T102",
                "user_id": "U002",
                "title": "When should I use PostgreSQL vs MongoDB?",
                "content": "For a medium-scale e-commerce project, which database is more recommended and why?",
                "created_at": "2026-04-22T09:45:00Z",
                "updated_at": "2026-04-22T10:00:00Z"
            },
            {
                "id": "T103",
                "user_id": "U001",
                "title": "Getting a CORS error when hitting the API from React",
                "content": "I keep getting an 'Access-Control-Allow-Origin' error. How do I handle this on the Express.js side?",
                "created_at": "2026-04-22T11:20:00Z",
                "updated_at": "2026-04-22T11:20:00Z"
            }
        ],
        skipDuplicates: true,
    });

    // Seed inserts ids manually, so move the sequences past them to avoid id collisions on new rows
    await prisma.$executeRaw`SELECT setval('users_id_seq', COALESCE((SELECT MAX(substr(id, 2)::int) FROM users), 1))`;
    await prisma.$executeRaw`SELECT setval('threads_id_seq', COALESCE((SELECT MAX(substr(id, 2)::int) FROM threads), 1))`;

    console.log("✅ Seeding completed.");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

