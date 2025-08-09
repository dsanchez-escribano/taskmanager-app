package com.example.taskmanager.dto;

import com.example.taskmanager.model.Methodology;
import java.time.LocalDateTime;
import java.util.List;

public class BoardDto {
    
    private Long id;
    private String name;
    private String description;
    private String color;
    private Methodology methodology;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private UserDto owner;
    private List<TaskListDto> taskLists;
    
    // Constructors
    public BoardDto() {}
    
    public BoardDto(Long id, String name, String description, String color, 
                   Methodology methodology, LocalDateTime createdAt, LocalDateTime updatedAt, UserDto owner) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.color = color;
        this.methodology = methodology;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.owner = owner;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public String getColor() {
        return color;
    }
    
    public void setColor(String color) {
        this.color = color;
    }
    
    public Methodology getMethodology() {
        return methodology;
    }
    
    public void setMethodology(Methodology methodology) {
        this.methodology = methodology;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
    
    public UserDto getOwner() {
        return owner;
    }
    
    public void setOwner(UserDto owner) {
        this.owner = owner;
    }
    
    public List<TaskListDto> getTaskLists() {
        return taskLists;
    }
    
    public void setTaskLists(List<TaskListDto> taskLists) {
        this.taskLists = taskLists;
    }
}
