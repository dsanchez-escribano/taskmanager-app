package com.example.taskmanager.dto;

import com.example.taskmanager.model.Methodology;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CreateBoardDto {
    
    @NotBlank(message = "Board name is required")
    @Size(min = 2, max = 100, message = "Board name must be between 2 and 100 characters")
    private String name;
    
    @Size(max = 500, message = "Description cannot exceed 500 characters")
    private String description;
    
    private String color = "#3B82F6"; // Default blue color
    
    private Methodology methodology = Methodology.KANBAN; // Default methodology
    
    // Constructors
    public CreateBoardDto() {}
    
    public CreateBoardDto(String name, String description, String color, Methodology methodology) {
        this.name = name;
        this.description = description;
        this.color = color;
        this.methodology = methodology;
    }
    
    // Getters and Setters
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
}
