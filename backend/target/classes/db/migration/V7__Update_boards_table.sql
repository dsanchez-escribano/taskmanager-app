-- V7__Update_boards_table.sql
-- Rename title column to name and add color column
ALTER TABLE boards RENAME COLUMN title TO name;
ALTER TABLE boards ADD COLUMN color VARCHAR(50);
