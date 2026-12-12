ALTER TABLE "categories" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();--> statement-breakpoint
ALTER TABLE "categories" ALTER COLUMN "userId" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "incomes" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();