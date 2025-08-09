-- Reverse the V9 migration to start fresh
DROP INDEX IF EXISTS idx_tasks_story_points;
DROP INDEX IF EXISTS idx_tasks_status;

ALTER TABLE tasks DROP COLUMN IF EXISTS status;
ALTER TABLE tasks DROP COLUMN IF EXISTS story_points;  
ALTER TABLE tasks DROP COLUMN IF EXISTS worked_hours;
ALTER TABLE tasks DROP COLUMN IF EXISTS estimated_hours;
