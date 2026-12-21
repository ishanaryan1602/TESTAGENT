-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "colors" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "compareAtPriceCents" INTEGER,
ADD COLUMN     "imageUrl" TEXT,
ADD COLUMN     "images" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "sections" JSONB NOT NULL DEFAULT '[]';
