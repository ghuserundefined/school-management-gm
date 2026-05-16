/*
  Warnings:

  - You are about to drop the column `address` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `admissionYear` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `fullName` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `guardianName` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `photo` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `rollNumber` on the `Student` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[registrationNumber]` on the table `Student` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `bloodGroup` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `contactNumber` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `dateOfBirth` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fatherName` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fullAddress` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `motherName` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `registrationNumber` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `schoolName` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `studentName` to the `Student` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "StaffStatus" AS ENUM ('ACTIVE', 'INACTIVE');

-- DropIndex
DROP INDEX "Student_email_key";

-- DropIndex
DROP INDEX "Student_rollNumber_key";

-- AlterTable
ALTER TABLE "Student" DROP COLUMN "address",
DROP COLUMN "admissionYear",
DROP COLUMN "fullName",
DROP COLUMN "guardianName",
DROP COLUMN "phone",
DROP COLUMN "photo",
DROP COLUMN "rollNumber",
ADD COLUMN     "bloodGroup" TEXT NOT NULL,
ADD COLUMN     "className" TEXT,
ADD COLUMN     "contactNumber" TEXT NOT NULL,
ADD COLUMN     "courseFee" DOUBLE PRECISION,
ADD COLUMN     "dateOfBirth" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "fatherName" TEXT NOT NULL,
ADD COLUMN     "fullAddress" TEXT NOT NULL,
ADD COLUMN     "medicalDetails" TEXT,
ADD COLUMN     "miscellaneousFee" DOUBLE PRECISION,
ADD COLUMN     "monthlyFee" DOUBLE PRECISION,
ADD COLUMN     "motherName" TEXT NOT NULL,
ADD COLUMN     "otherItems" JSONB,
ADD COLUMN     "registrationNumber" TEXT NOT NULL,
ADD COLUMN     "schoolLogo" TEXT,
ADD COLUMN     "schoolName" TEXT NOT NULL,
ADD COLUMN     "section" TEXT,
ADD COLUMN     "studentName" TEXT NOT NULL,
ADD COLUMN     "studentPhoto" TEXT,
ADD COLUMN     "uniformDetails" TEXT;

-- CreateTable
CREATE TABLE "Staff" (
    "id" TEXT NOT NULL,
    "staffName" TEXT NOT NULL,
    "fatherName" TEXT NOT NULL,
    "motherName" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "postName" TEXT NOT NULL,
    "dateOfJoining" TIMESTAMP(3) NOT NULL,
    "dateOfBirth" TIMESTAMP(3) NOT NULL,
    "educationalQualification" TEXT NOT NULL,
    "extraCurriculumActivities" TEXT,
    "mobileNumber" TEXT NOT NULL,
    "emailAddress" TEXT NOT NULL,
    "aadhaarNumber" TEXT NOT NULL,
    "photoUrl" TEXT,
    "status" "StaffStatus" NOT NULL DEFAULT 'ACTIVE',
    "village" TEXT NOT NULL,
    "post" TEXT NOT NULL,
    "policeStation" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "pinCode" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Staff_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Staff_emailAddress_key" ON "Staff"("emailAddress");

-- CreateIndex
CREATE UNIQUE INDEX "Staff_aadhaarNumber_key" ON "Staff"("aadhaarNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Student_registrationNumber_key" ON "Student"("registrationNumber");
