/*
  Warnings:

  - You are about to drop the column `shareBps` on the `Transaction` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Transaction" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "amountCents" INTEGER NOT NULL,
    "date" DATETIME NOT NULL,
    "description" TEXT,
    "share" BOOLEAN NOT NULL,
    "ownerShareBps" INTEGER NOT NULL DEFAULT 10000,
    "debt" BOOLEAN NOT NULL,
    "settled" BOOLEAN,
    "save" BOOLEAN NOT NULL,
    "subjectId" INTEGER NOT NULL,
    "categoryId" INTEGER NOT NULL,
    "subcategoryId" INTEGER NOT NULL,
    "paidById" INTEGER,
    "paidForId" INTEGER,
    CONSTRAINT "Transaction_subjectId_fkey" FOREIGN KEY ("subjectId") REFERENCES "Subject" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Transaction_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Transaction_subcategoryId_fkey" FOREIGN KEY ("subcategoryId") REFERENCES "Subcategory" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Transaction_paidById_fkey" FOREIGN KEY ("paidById") REFERENCES "Subject" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Transaction_paidForId_fkey" FOREIGN KEY ("paidForId") REFERENCES "Subject" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Transaction" ("amountCents", "categoryId", "date", "debt", "description", "id", "paidById", "paidForId", "save", "settled", "share", "subcategoryId", "subjectId") SELECT "amountCents", "categoryId", "date", "debt", "description", "id", "paidById", "paidForId", "save", "settled", "share", "subcategoryId", "subjectId" FROM "Transaction";
DROP TABLE "Transaction";
ALTER TABLE "new_Transaction" RENAME TO "Transaction";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
