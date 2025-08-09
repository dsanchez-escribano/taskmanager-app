package com.example.taskmanager.service;

import com.example.taskmanager.model.Board;
import com.example.taskmanager.model.TaskList;
import com.example.taskmanager.model.Methodology;
import com.example.taskmanager.repository.TaskListRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

@Service
public class MethodologyService {

    private final TaskListRepository taskListRepository;

    public MethodologyService(TaskListRepository taskListRepository) {
        this.taskListRepository = taskListRepository;
    }

    public void createDefaultTaskLists(Board board) {
        List<String> listNames = getDefaultListNames(board.getMethodology());
        
        for (int i = 0; i < listNames.size(); i++) {
            TaskList taskList = new TaskList();
            taskList.setTitle(listNames.get(i));
            taskList.setPosition(i);
            taskList.setBoard(board);
            taskList.setCreatedAt(LocalDateTime.now());
            taskList.setUpdatedAt(LocalDateTime.now());
            
            taskListRepository.save(taskList);
        }
    }

    private List<String> getDefaultListNames(Methodology methodology) {
        switch (methodology) {
            case KANBAN:
                return Arrays.asList("To Do", "In Progress", "Done");
            
            case SCRUM:
                return Arrays.asList("Product Backlog", "Sprint Backlog", "In Progress", "Testing", "Done");
            
            case XP:
                return Arrays.asList("User Stories", "Development", "Testing", "Integration", "Done");
            
            case AGILE:
                return Arrays.asList("Backlog", "Ready", "In Progress", "Review", "Done");
            
            default:
                return Arrays.asList("To Do", "In Progress", "Done");
        }
    }

    public String getMethodologyDescription(Methodology methodology) {
        switch (methodology) {
            case KANBAN:
                return "Visualiza el flujo de trabajo con un sistema de pull. Ideal para trabajo continuo y mejora del flujo.";
            
            case SCRUM:
                return "Metodología ágil con sprints de tiempo fijo. Incluye ceremonias como Daily, Sprint Planning, Review y Retrospective.";
            
            case XP:
                return "Enfoque en la excelencia técnica con prácticas como TDD, pair programming y refactoring continuo.";
            
            case AGILE:
                return "Metodología ágil genérica que se adapta a diferentes tipos de proyectos con flexibilidad.";
            
            default:
                return "Metodología de gestión de proyectos.";
        }
    }

    public List<String> getMethodologyPractices(Methodology methodology) {
        switch (methodology) {
            case KANBAN:
                return Arrays.asList(
                    "Visualizar el flujo de trabajo",
                    "Limitar el WIP (Work in Progress)",
                    "Gestionar el flujo",
                    "Hacer explícitas las políticas",
                    "Implementar ciclos de feedback",
                    "Mejorar colaborativamente"
                );
            
            case SCRUM:
                return Arrays.asList(
                    "Sprints de 1-4 semanas",
                    "Daily Standup (15 min)",
                    "Sprint Planning",
                    "Sprint Review",
                    "Sprint Retrospective",
                    "Product Backlog refinement"
                );
            
            case XP:
                return Arrays.asList(
                    "Test-Driven Development (TDD)",
                    "Pair Programming",
                    "Refactoring continuo",
                    "Integración continua",
                    "Releases pequeñas y frecuentes",
                    "Cliente en el sitio"
                );
            
            case AGILE:
                return Arrays.asList(
                    "Iteraciones cortas",
                    "Feedback continuo",
                    "Adaptación al cambio",
                    "Colaboración con el cliente",
                    "Entregas incrementales",
                    "Mejora continua"
                );
            
            default:
                return Arrays.asList("Gestión flexible de proyectos");
        }
    }
}
