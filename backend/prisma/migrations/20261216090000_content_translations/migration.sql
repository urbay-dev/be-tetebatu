BEGIN;

ALTER TABLE "Area" ADD COLUMN "translations" JSONB NOT NULL DEFAULT '{}';
ALTER TABLE "Guide" ADD COLUMN "translations" JSONB NOT NULL DEFAULT '{}';
ALTER TABLE "ServiceCategory" ADD COLUMN "translations" JSONB NOT NULL DEFAULT '{}';
ALTER TABLE "Service" ADD COLUMN "translations" JSONB NOT NULL DEFAULT '{}';
ALTER TABLE "ServiceFacility" ADD COLUMN "translations" JSONB NOT NULL DEFAULT '{}';
ALTER TABLE "ServiceFeature" ADD COLUMN "translations" JSONB NOT NULL DEFAULT '{}';
ALTER TABLE "ServicePrice" ADD COLUMN "translations" JSONB NOT NULL DEFAULT '{}';
ALTER TABLE "Article" ADD COLUMN "translations" JSONB NOT NULL DEFAULT '{}';
ALTER TABLE "HomepageSection" ADD COLUMN "translations" JSONB NOT NULL DEFAULT '{}';

COMMIT;
