package com.example.taskmanager.repository;

import com.example.taskmanager.model.Board;
import com.example.taskmanager.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BoardRepository extends JpaRepository<Board, Long> {
    
    List<Board> findByOwnerOrderByCreatedAtDesc(User owner);
    
    List<Board> findByOwnerIdOrderByCreatedAtDesc(Long ownerId);
}
