-- AlterTable
ALTER TABLE "CorruptionReport" ADD COLUMN     "budgetReference" TEXT,
ADD COLUMN     "courtCaseNumber" TEXT,
ADD COLUMN     "courtName" TEXT,
ADD COLUMN     "investigationAgency" TEXT,
ADD COLUMN     "investigator" TEXT,
ADD COLUMN     "isPublicShamed" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "legalDecision" TEXT,
ADD COLUMN     "legalNotes" TEXT,
ADD COLUMN     "prosecutionOffice" TEXT,
ADD COLUMN     "region" TEXT,
ADD COLUMN     "reporterNin" TEXT,
ADD COLUMN     "stage" TEXT NOT NULL DEFAULT 'RECEIVED',
ADD COLUMN     "verdict" TEXT,
ADD COLUMN     "verdictNotes" TEXT;

-- AlterTable
ALTER TABLE "Member" ADD COLUMN     "alternatePhone" TEXT,
ADD COLUMN     "county" TEXT,
ADD COLUMN     "parish" TEXT,
ADD COLUMN     "region" TEXT,
ADD COLUMN     "role" TEXT NOT NULL DEFAULT 'CADRE';

-- AlterTable
ALTER TABLE "PatrioticOfficer" ADD COLUMN     "county" TEXT,
ADD COLUMN     "linkedMemberId" TEXT,
ADD COLUMN     "parish" TEXT,
ADD COLUMN     "region" TEXT;

-- CreateTable
CREATE TABLE "CaseEvidence" (
    "id" TEXT NOT NULL,
    "caseId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "filename" TEXT NOT NULL,
    "size" INTEGER NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CaseEvidence_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "CaseEvidence_caseId_idx" ON "CaseEvidence"("caseId");

-- CreateIndex
CREATE INDEX "CaseEvidence_type_idx" ON "CaseEvidence"("type");

-- CreateIndex
CREATE INDEX "CorruptionReport_stage_idx" ON "CorruptionReport"("stage");

-- CreateIndex
CREATE INDEX "CorruptionReport_category_idx" ON "CorruptionReport"("category");

-- CreateIndex
CREATE INDEX "Member_identityNumber_idx" ON "Member"("identityNumber");

-- CreateIndex
CREATE INDEX "Member_alternatePhone_idx" ON "Member"("alternatePhone");

-- CreateIndex
CREATE INDEX "Member_region_idx" ON "Member"("region");

-- CreateIndex
CREATE INDEX "Member_role_idx" ON "Member"("role");

-- CreateIndex
CREATE INDEX "PatrioticOfficer_identityNumber_idx" ON "PatrioticOfficer"("identityNumber");

-- CreateIndex
CREATE INDEX "PatrioticOfficer_region_idx" ON "PatrioticOfficer"("region");

-- AddForeignKey
ALTER TABLE "CaseEvidence" ADD CONSTRAINT "CaseEvidence_caseId_fkey" FOREIGN KEY ("caseId") REFERENCES "CorruptionReport"("id") ON DELETE CASCADE ON UPDATE CASCADE;
