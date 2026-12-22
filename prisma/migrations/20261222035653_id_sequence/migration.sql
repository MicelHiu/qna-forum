-- AlterTable
ALTER TABLE "threads" ALTER COLUMN "id" SET DEFAULT 'T' || lpad(nextval('threads_id_seq')::text, 3, '0');

-- AlterTable
ALTER TABLE "users" ALTER COLUMN "id" SET DEFAULT 'U' || lpad(nextval('users_id_seq')::text, 3, '0');
