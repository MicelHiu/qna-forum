-- CreateSequence
CREATE SEQUENCE "users_id_seq" START 1;
CREATE SEQUENCE "threads_id_seq" START 1;

-- AlterTable
ALTER TABLE "users" ALTER COLUMN "id" SET DEFAULT 'U' || lpad(nextval('users_id_seq')::text, 3, '0');
ALTER TABLE "threads" ALTER COLUMN "id" SET DEFAULT 'T' || lpad(nextval('threads_id_seq')::text, 3, '0');
