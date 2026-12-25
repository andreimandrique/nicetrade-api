-- CreateTable
CREATE TABLE "Signal" (
    "id" SERIAL NOT NULL,
    "crypto_id" INTEGER NOT NULL,
    "interval" TEXT NOT NULL,
    "hasBullishDivergence" BOOLEAN NOT NULL DEFAULT false,
    "hasBearishDivergence" BOOLEAN NOT NULL DEFAULT false,
    "hasOverboughtRsi" BOOLEAN NOT NULL DEFAULT false,
    "hasOversoldRsi" BOOLEAN NOT NULL DEFAULT false,
    "scannedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Signal_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Signal_scannedAt_idx" ON "Signal"("scannedAt");

-- CreateIndex
CREATE UNIQUE INDEX "Signal_crypto_id_interval_key" ON "Signal"("crypto_id", "interval");

-- AddForeignKey
ALTER TABLE "Signal" ADD CONSTRAINT "Signal_crypto_id_fkey" FOREIGN KEY ("crypto_id") REFERENCES "Crypto"("id") ON DELETE CASCADE ON UPDATE CASCADE;
