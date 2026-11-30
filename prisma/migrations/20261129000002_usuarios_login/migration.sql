-- AlterTable
ALTER TABLE "usuarios" ADD COLUMN "login" TEXT NOT NULL DEFAULT '';

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_login_key" ON "usuarios"("login");
