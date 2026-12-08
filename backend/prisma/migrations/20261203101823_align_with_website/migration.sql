/*
  Warnings:

  - You are about to drop the column `dateOfBirth` on the `Member` table. All the data in the column will be lost.
  - You are about to drop the column `maritalStatus` on the `Member` table. All the data in the column will be lost.
  - You are about to drop the column `occupation` on the `Member` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Member" DROP COLUMN "dateOfBirth",
DROP COLUMN "maritalStatus",
DROP COLUMN "occupation",
ADD COLUMN     "age" INTEGER,
ADD COLUMN     "country" TEXT,
ADD COLUMN     "isDiaspora" BOOLEAN NOT NULL DEFAULT false,
ALTER COLUMN "phone" DROP NOT NULL;
