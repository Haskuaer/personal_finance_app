-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Transaction" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "subject" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "category" TEXT NOT NULL,
    "subcategory" TEXT NOT NULL,
    "date" DATETIME NOT NULL,
    "description" TEXT,
    "share" BOOLEAN NOT NULL,
    "paidBy" TEXT,
    "paidFor" TEXT,
    "sharePercent" INTEGER,
    "debt" BOOLEAN NOT NULL,
    "save" BOOLEAN NOT NULL
);
INSERT INTO "new_Transaction" ("amount", "category", "date", "debt", "id", "save", "share", "sharePercent", "subcategory", "subject") SELECT "amount", "category", "date", "debt", "id", "save", "share", "sharePercent", "subcategory", "subject" FROM "Transaction";
DROP TABLE "Transaction";
ALTER TABLE "new_Transaction" RENAME TO "Transaction";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
