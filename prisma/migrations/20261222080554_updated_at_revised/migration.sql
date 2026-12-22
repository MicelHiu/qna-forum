-- AlterTable
ALTER TABLE "threads" ALTER COLUMN "id" SET DEFAULT 'T' || lpad(nextval('threads_id_seq')::text, 3, '0'),
ALTER COLUMN "updated_at" DROP DEFAULT,
ALTER COLUMN "updated_at" SET DATA TYPE TIMESTAMP(3);

-- AlterTable
ALTER TABLE "users" ALTER COLUMN "id" SET DEFAULT 'U' || lpad(nextval('users_id_seq')::text, 3, '0');
