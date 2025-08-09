-- Add time tracking and status fields to tasks table with correct types
ALTER TABLE tasks ADD COLUMN estimated_hours DOUBLE PRECISION;
ALTER TABLE tasks ADD COLUMN worked_hours DOUBLE PRECISION DEFAULT 0.0;
ALTER TABLE tasks ADD COLUMN story_points INTEGER;
ALTER TABLE tasks ADD COLUMN status VARCHAR(50) DEFAULT 'NEW';

-- Add index for better query performance
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_story_points ON tasks(story_points);
