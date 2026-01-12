/*
  Warnings:

  - Added the required column `totalCost` to the `Bookings` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Bookings" ADD COLUMN     "totalCost" INTEGER NOT NULL;
