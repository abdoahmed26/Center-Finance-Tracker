-- Store transaction dates as calendar dates instead of timestamps.
-- Existing values were created from local midnight, so adding 12 hours safely
-- moves previous-evening UTC timestamps back onto the intended date.
ALTER TABLE "Transaction"
ALTER COLUMN "date" TYPE DATE
USING ("date" + interval '12 hours')::date;
