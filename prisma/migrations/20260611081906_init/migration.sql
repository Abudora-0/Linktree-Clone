-- CreateTable
CREATE TABLE "Linktree" (
    "id" TEXT NOT NULL,
    "handle" TEXT NOT NULL,
    "pic" TEXT,
    "desc" TEXT,
    "links" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Linktree_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Linktree_handle_key" ON "Linktree"("handle");
