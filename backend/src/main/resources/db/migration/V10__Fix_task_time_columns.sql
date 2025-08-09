-- Fix column types for time tracking fields
ALTER TABLE tasks ALTER COLUMN estimated_hours TYPE DOUBLE PRECISION;
ALTER TABLE tasks ALTER COLUMN worked_hours TYPE DOUBLE PRECISION;
