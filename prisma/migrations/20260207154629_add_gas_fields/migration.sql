/*
  Warnings:

  - The primary key for the `GasRequisition` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to alter the column `id` on the `GasRequisition` table. The data in that column could be lost. The data in that column will be cast from `String` to `Int`.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_GasRequisition" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "date" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "liters" REAL,
    "km" INTEGER,
    "provider" TEXT,
    "driver" TEXT,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "userId" TEXT NOT NULL,
    "vehicleId" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "GasRequisition_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "GasRequisition_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "Vehicle" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "GasRequisition_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_GasRequisition" ("createdAt", "date", "id", "km", "liters", "status", "tenantId", "updatedAt", "userId", "vehicleId") SELECT "createdAt", "date", "id", "km", "liters", "status", "tenantId", "updatedAt", "userId", "vehicleId" FROM "GasRequisition";
DROP TABLE "GasRequisition";
ALTER TABLE "new_GasRequisition" RENAME TO "GasRequisition";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
