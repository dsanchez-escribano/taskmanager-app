package com.example.taskmanager.repository;

import com.example.taskmanager.model.TaskList;
import com.example.taskmanager.model.Board;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskListRepository extends JpaRepository<TaskList, Long> {
    
    List<TaskList> findByBoardOrderByPositionAsc(Board board);
    
    List<TaskList> findByBoardIdOrderByPositionAsc(Long boardId);
}
