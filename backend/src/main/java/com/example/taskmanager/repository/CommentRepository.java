package com.example.taskmanager.repository;

import com.example.taskmanager.model.Comment;
import com.example.taskmanager.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long> {
    
    List<Comment> findByTaskOrderByCreatedAtAsc(Task task);
    
    List<Comment> findByTaskIdOrderByCreatedAtAsc(Long taskId);
}
