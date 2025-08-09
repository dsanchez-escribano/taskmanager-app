package com.example.taskmanager.dto;

import com.example.taskmanager.model.Task;
import java.time.LocalDateTime;
import java.util.Set;

public class CreateTaskDto {
    private String title;
    private String description;
    private LocalDateTime dueDate;
    private Integer position;
    private Task.Priority priority = Task.Priority.MEDIUM;
    private Task.Status status = Task.Status.NEW;
    private Double estimatedHours;
    private Integer storyPoints;
    private Set<Long> assignedUserIds;
    
    public CreateTaskDto() {}
    
    // Getters and Setters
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
    
    public LocalDateTime getDueDate() {
        return dueDate;
    }
    
    public void setDueDate(LocalDateTime dueDate) {
        this.dueDate = dueDate;
    }
    
    public Integer getPosition() {
        return position;
    }
    
    public void setPosition(Integer position) {
        this.position = position;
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
    
    public Integer getStoryPoints() {
        return storyPoints;
    }
    
    public void setStoryPoints(Integer storyPoints) {
        this.storyPoints = storyPoints;
    }
    
    public Set<Long> getAssignedUserIds() {
        return assignedUserIds;
    }
    
    public void setAssignedUserIds(Set<Long> assignedUserIds) {
        this.assignedUserIds = assignedUserIds;
    }
}
