package com.example.taskmanager.repository;

import com.example.taskmanager.model.Task;
import com.example.taskmanager.model.TaskList;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    
    List<Task> findByTaskListOrderByPositionAsc(TaskList taskList);
    
    List<Task> findByTaskListIdOrderByPositionAsc(Long taskListId);
    
    @Query("SELECT MAX(t.position) FROM Task t WHERE t.taskList.id = :taskListId")
    Integer findMaxPositionByTaskListId(@Param("taskListId") Long taskListId);
}
