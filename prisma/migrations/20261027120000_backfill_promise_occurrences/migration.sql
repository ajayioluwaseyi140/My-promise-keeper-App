-- Preserve the latest known outcome for promises created before occurrence tracking.
UPDATE "promises"
SET "fulfilledCount" = 1
WHERE "status" = 'FULFILLED' AND "fulfilledCount" = 0;

UPDATE "promises"
SET "cancelledCount" = 1
WHERE "status" = 'CANCELLED' AND "cancelledCount" = 0;

INSERT INTO "promise_occurrences" ("promiseId", "dueDate", "status", "completedAt")
SELECT "id", "dueDate", "status", "completedAt"
FROM "promises"
WHERE "dueDate" IS NOT NULL
ON CONFLICT ("promiseId", "dueDate") DO NOTHING;
