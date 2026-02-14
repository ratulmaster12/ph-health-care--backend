-- CreateTable
CREATE TABLE "Specially" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "icon" VARCHAR(235),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "Specially_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Specially_title_key" ON "Specially"("title");

-- CreateIndex
CREATE INDEX "idx-specially_isDeleted" ON "Specially"("isDeleted");

-- CreateIndex
CREATE INDEX "idx_specially_title" ON "Specially"("title");
