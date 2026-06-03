/*
  Warnings:

  - You are about to drop the column `date` on the `attendance` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `attendance` DROP COLUMN `date`;

-- AlterTable
ALTER TABLE `user` MODIFY `npm` VARCHAR(191) NULL,
    MODIFY `university` VARCHAR(191) NULL;
