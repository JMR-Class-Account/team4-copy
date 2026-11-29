-- Practice problems grouped by language. Safe to run again.
--   language:     which language section a problem is in, and the only language it accepts.
--                 NULL means "Any language" (students pick).
--   starter_code: what the editor starts with.
BEGIN;

ALTER TABLE problems ADD COLUMN IF NOT EXISTS language VARCHAR(20);
ALTER TABLE problems ADD COLUMN IF NOT EXISTS starter_code TEXT;

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'problems_language_check') THEN
        ALTER TABLE problems ADD CONSTRAINT problems_language_check
            CHECK (language IS NULL OR language IN ('python', 'javascript', 'java', 'c', 'cpp'));
    END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_submissions_problem_user_status
    ON submissions (problem_id, user_id, status);

COMMIT;
