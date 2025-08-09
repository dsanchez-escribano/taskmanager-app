-- V5__Create_task_users_table.sql
CREATE TABLE task_users (
    task_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    PRIMARY KEY (task_id, user_id),
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_task_users_task_id ON task_users(task_id);
CREATE INDEX idx_task_users_user_id ON task_users(user_id);
