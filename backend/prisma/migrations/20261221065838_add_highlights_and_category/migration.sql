-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "category" TEXT NOT NULL DEFAULT 'General',
ADD COLUMN     "highlights" TEXT[] DEFAULT ARRAY[]::TEXT[];
