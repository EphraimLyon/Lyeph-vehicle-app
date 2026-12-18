-- CreateEnum
CREATE TYPE "vehicle"."VehicleType" AS ENUM ('CAR', 'SUV', 'VAN', 'PICKUP', 'MINIBUS');

-- CreateEnum
CREATE TYPE "vehicle"."Transmission" AS ENUM ('AUTOMATIC', 'MANUAL');

-- CreateEnum
CREATE TYPE "vehicle"."FuelType" AS ENUM ('PETROL', 'DIESEL', 'HYBRID', 'ELECTRIC');

-- CreateEnum
CREATE TYPE "vehicle"."VehicleStatus" AS ENUM ('DRAFT', 'PENDING_REVIEW', 'ACTIVE', 'REJECTED', 'SUSPENDED', 'ARCHIVED');

-- CreateTable
CREATE TABLE "vehicle"."vehicles" (
    "id" UUID NOT NULL,
    "ownerId" UUID NOT NULL,
    "make" VARCHAR(80) NOT NULL,
    "model" VARCHAR(100) NOT NULL,
    "year" INTEGER NOT NULL,
    "registrationNumber" VARCHAR(30) NOT NULL,
    "vehicleType" "vehicle"."VehicleType" NOT NULL,
    "transmission" "vehicle"."Transmission" NOT NULL,
    "fuelType" "vehicle"."FuelType" NOT NULL,
    "seats" INTEGER NOT NULL,
    "description" TEXT,
    "state" VARCHAR(80) NOT NULL,
    "city" VARCHAR(100) NOT NULL,
    "dailyRate" DECIMAL(12,2) NOT NULL,
    "currency" VARCHAR(3) NOT NULL DEFAULT 'NGN',
    "status" "vehicle"."VehicleStatus" NOT NULL DEFAULT 'DRAFT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "vehicles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vehicle"."VehicleImage" (
    "id" UUID NOT NULL,
    "vehicleId" UUID NOT NULL,
    "url" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VehicleImage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "vehicles_registrationNumber_key" ON "vehicle"."vehicles"("registrationNumber");

-- CreateIndex
CREATE INDEX "vehicles_ownerId_idx" ON "vehicle"."vehicles"("ownerId");

-- CreateIndex
CREATE INDEX "vehicles_status_state_city_idx" ON "vehicle"."vehicles"("status", "state", "city");

-- CreateIndex
CREATE INDEX "vehicles_make_model_idx" ON "vehicle"."vehicles"("make", "model");

-- CreateIndex
CREATE INDEX "VehicleImage_vehicleId_idx" ON "vehicle"."VehicleImage"("vehicleId");

-- AddForeignKey
ALTER TABLE "vehicle"."VehicleImage" ADD CONSTRAINT "VehicleImage_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "vehicle"."vehicles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
