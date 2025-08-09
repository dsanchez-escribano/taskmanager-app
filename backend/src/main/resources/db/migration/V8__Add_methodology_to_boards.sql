-- V8__Add_methodology_to_boards.sql
-- Add methodology column to boards table
ALTER TABLE boards ADD COLUMN methodology VARCHAR(50) DEFAULT 'KANBAN';
