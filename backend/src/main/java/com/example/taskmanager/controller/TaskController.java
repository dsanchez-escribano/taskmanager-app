package com.example.taskmanager.controller;

import com.example.taskmanager.dto.CreateTaskDto;
import com.example.taskmanager.dto.TaskDto;
import com.example.taskmanager.model.Task;
import com.example.taskmanager.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tasks")
@PreAuthorize("hasRole('USER')")
public class TaskController {

    @Autowired
    private TaskService taskService;

    @GetMapping("/list/{taskListId}")
    public ResponseEntity<List<TaskDto>> getTasksByTaskList(@PathVariable Long taskListId) {
        List<TaskDto> tasks = taskService.getTasksByTaskList(taskListId);
        return ResponseEntity.ok(tasks);
    }

    @PostMapping("/list/{taskListId}")
    public ResponseEntity<TaskDto> createTask(@PathVariable Long taskListId, @RequestBody CreateTaskDto createTaskDto) {
        TaskDto task = taskService.createTask(taskListId, createTaskDto);
        return ResponseEntity.ok(task);
    }

    @GetMapping("/{taskId}")
    public ResponseEntity<TaskDto> getTask(@PathVariable Long taskId) {
        TaskDto task = taskService.getTaskById(taskId);
        return ResponseEntity.ok(task);
    }

    @PutMapping("/{taskId}")
    public ResponseEntity<TaskDto> updateTask(@PathVariable Long taskId, @RequestBody CreateTaskDto updateTaskDto) {
        TaskDto task = taskService.updateTask(taskId, updateTaskDto);
        return ResponseEntity.ok(task);
    }

    @DeleteMapping("/{taskId}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long taskId) {
        taskService.deleteTask(taskId);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{taskId}/move")
    public ResponseEntity<TaskDto> moveTask(@PathVariable Long taskId, @RequestParam Long newTaskListId, @RequestParam Integer position) {
        TaskDto task = taskService.moveTask(taskId, newTaskListId, position);
        return ResponseEntity.ok(task);
    }
    
    @PutMapping("/{taskId}/time")
    public ResponseEntity<TaskDto> updateTaskTime(@PathVariable Long taskId, @RequestParam Double workedHours) {
        TaskDto task = taskService.updateWorkedHours(taskId, workedHours);
        return ResponseEntity.ok(task);
    }
    
    @PutMapping("/{taskId}/status")
    public ResponseEntity<TaskDto> updateTaskStatus(@PathVariable Long taskId, @RequestParam Task.Status status) {
        TaskDto task = taskService.updateTaskStatus(taskId, status);
        return ResponseEntity.ok(task);
    }
}
