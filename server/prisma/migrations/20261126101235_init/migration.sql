-- CreateTable
CREATE TABLE "Transaction" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "subject" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "category" TEXT NOT NULL,
    "subcategory" TEXT NOT NULL,
    "date" DATETIME NOT NULL,
    "share" BOOLEAN NOT NULL,
    "sharePercent" INTEGER NOT NULL,
    "debt" BOOLEAN NOT NULL,
    "save" BOOLEAN NOT NULL
);
