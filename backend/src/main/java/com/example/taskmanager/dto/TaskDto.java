package com.example.taskmanager.dto;

import com.example.taskmanager.model.Task;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

public class TaskDto {
    
    private Long id;
    private String title;
    private String description;
    private Integer position;
    private LocalDateTime dueDate;
    private Task.Priority priority;
    private Task.Status status;
    private Double estimatedHours;
    private Double workedHours;
    private Integer storyPoints;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Long taskListId;
    private Set<UserDto> assignedUsers;
    
    // Constructors
    public TaskDto() {}
    
    public TaskDto(Long id, String title, String description, Integer position, 
                   LocalDateTime dueDate, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.position = position;
        this.dueDate = dueDate;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getTitle() {
        return title;
    }
    
    public void setTitle(String title) {
        this.title = title;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public Integer getPosition() {
        return position;
    }
    
    public void setPosition(Integer position) {
        this.position = position;
    }
    
    public LocalDateTime getDueDate() {
        return dueDate;
    }
    
    public void setDueDate(LocalDateTime dueDate) {
        this.dueDate = dueDate;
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
    
    public Task.Priority getPriority() {
        return priority;
    }
    
    public void setPriority(Task.Priority priority) {
        this.priority = priority;
    }
    
    public Task.Status getStatus() {
        return status;
    }
    
    public void setStatus(Task.Status status) {
        this.status = status;
    }
    
    public Double getEstimatedHours() {
        return estimatedHours;
    }
    
    public void setEstimatedHours(Double estimatedHours) {
        this.estimatedHours = estimatedHours;
    }
    
    public Double getWorkedHours() {
        return workedHours;
    }
    
    public void setWorkedHours(Double workedHours) {
        this.workedHours = workedHours;
    }
    
    public Integer getStoryPoints() {
        return storyPoints;
    }
    
    public void setStoryPoints(Integer storyPoints) {
        this.storyPoints = storyPoints;
    }
    
    public Long getTaskListId() {
        return taskListId;
    }
    
    public void setTaskListId(Long taskListId) {
        this.taskListId = taskListId;
    }
    
    public Set<UserDto> getAssignedUsers() {
        return assignedUsers;
    }
    
    public void setAssignedUsers(Set<UserDto> assignedUsers) {
        this.assignedUsers = assignedUsers;
    }
}
