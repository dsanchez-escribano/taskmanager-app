package com.example.taskmanager.service;

import com.example.taskmanager.dto.CreateTaskDto;
import com.example.taskmanager.dto.TaskDto;
import com.example.taskmanager.dto.UserDto;
import com.example.taskmanager.model.Task;
import com.example.taskmanager.model.TaskList;
import com.example.taskmanager.model.User;
import com.example.taskmanager.repository.TaskRepository;
import com.example.taskmanager.repository.TaskListRepository;
import com.example.taskmanager.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;
    
    @Autowired
    private TaskListRepository taskListRepository;
    
    @Autowired
    private UserRepository userRepository;

    public List<TaskDto> getTasksByTaskList(Long taskListId) {
        List<Task> tasks = taskRepository.findByTaskListIdOrderByPositionAsc(taskListId);
        return tasks.stream().map(this::convertToDto).collect(Collectors.toList());
    }

    @Transactional
    public TaskDto createTask(Long taskListId, CreateTaskDto createTaskDto) {
        TaskList taskList = taskListRepository.findById(taskListId)
            .orElseThrow(() -> new RuntimeException("TaskList not found"));

        Task task = new Task();
        task.setTitle(createTaskDto.getTitle());
        task.setDescription(createTaskDto.getDescription());
        task.setDueDate(createTaskDto.getDueDate());
        task.setPriority(createTaskDto.getPriority());
        task.setStatus(createTaskDto.getStatus());
        task.setEstimatedHours(createTaskDto.getEstimatedHours());
        task.setStoryPoints(createTaskDto.getStoryPoints());
        task.setWorkedHours(0.0);
        task.setTaskList(taskList);

        // Set position to last if not provided
        if (createTaskDto.getPosition() == null) {
            Integer maxPosition = taskRepository.findMaxPositionByTaskListId(taskListId);
            task.setPosition(maxPosition != null ? maxPosition + 1 : 0);
        } else {
            task.setPosition(createTaskDto.getPosition());
        }

        // Assign users if provided
        if (createTaskDto.getAssignedUserIds() != null && !createTaskDto.getAssignedUserIds().isEmpty()) {
            Set<User> assignedUsers = userRepository.findAllById(createTaskDto.getAssignedUserIds()).stream()
                .collect(Collectors.toSet());
            task.setAssignedUsers(assignedUsers);
        }

        Task savedTask = taskRepository.save(task);
        return convertToDto(savedTask);
    }

    public TaskDto getTaskById(Long taskId) {
        Task task = taskRepository.findById(taskId)
            .orElseThrow(() -> new RuntimeException("Task not found"));
        return convertToDto(task);
    }

    @Transactional
    public TaskDto updateTask(Long taskId, CreateTaskDto updateTaskDto) {
        Task task = taskRepository.findById(taskId)
            .orElseThrow(() -> new RuntimeException("Task not found"));

        task.setTitle(updateTaskDto.getTitle());
        task.setDescription(updateTaskDto.getDescription());
        task.setDueDate(updateTaskDto.getDueDate());
        task.setPriority(updateTaskDto.getPriority());
        task.setStatus(updateTaskDto.getStatus());
        task.setEstimatedHours(updateTaskDto.getEstimatedHours());
        task.setStoryPoints(updateTaskDto.getStoryPoints());
        task.setUpdatedAt(LocalDateTime.now());

        // Update assigned users if provided
        if (updateTaskDto.getAssignedUserIds() != null) {
            Set<User> assignedUsers = userRepository.findAllById(updateTaskDto.getAssignedUserIds()).stream()
                .collect(Collectors.toSet());
            task.setAssignedUsers(assignedUsers);
        }

        Task savedTask = taskRepository.save(task);
        return convertToDto(savedTask);
    }

    @Transactional
    public void deleteTask(Long taskId) {
        Task task = taskRepository.findById(taskId)
            .orElseThrow(() -> new RuntimeException("Task not found"));
        taskRepository.delete(task);
    }

    @Transactional
    public TaskDto moveTask(Long taskId, Long newTaskListId, Integer newPosition) {
        Task task = taskRepository.findById(taskId)
            .orElseThrow(() -> new RuntimeException("Task not found"));

        TaskList newTaskList = taskListRepository.findById(newTaskListId)
            .orElseThrow(() -> new RuntimeException("TaskList not found"));

        task.setTaskList(newTaskList);
        task.setPosition(newPosition);
        task.setUpdatedAt(LocalDateTime.now());

        Task savedTask = taskRepository.save(task);
        return convertToDto(savedTask);
    }

    @Transactional
    public TaskDto updateWorkedHours(Long taskId, Double workedHours) {
        Task task = taskRepository.findById(taskId)
            .orElseThrow(() -> new RuntimeException("Task not found"));

        task.setWorkedHours(workedHours);
        task.setUpdatedAt(LocalDateTime.now());

        Task savedTask = taskRepository.save(task);
        return convertToDto(savedTask);
    }

    @Transactional
    public TaskDto updateTaskStatus(Long taskId, Task.Status status) {
        Task task = taskRepository.findById(taskId)
            .orElseThrow(() -> new RuntimeException("Task not found"));

        task.setStatus(status);
        task.setUpdatedAt(LocalDateTime.now());

        Task savedTask = taskRepository.save(task);
        return convertToDto(savedTask);
    }

    private TaskDto convertToDto(Task task) {
        TaskDto dto = new TaskDto();
        dto.setId(task.getId());
        dto.setTitle(task.getTitle());
        dto.setDescription(task.getDescription());
        dto.setPosition(task.getPosition());
        dto.setDueDate(task.getDueDate());
        dto.setPriority(task.getPriority());
        dto.setStatus(task.getStatus());
        dto.setEstimatedHours(task.getEstimatedHours());
        dto.setWorkedHours(task.getWorkedHours());
        dto.setStoryPoints(task.getStoryPoints());
        dto.setCreatedAt(task.getCreatedAt());
        dto.setUpdatedAt(task.getUpdatedAt());
        dto.setTaskListId(task.getTaskList().getId());

        if (task.getAssignedUsers() != null) {
            dto.setAssignedUsers(task.getAssignedUsers().stream()
                .map(this::convertUserToDto)
                .collect(Collectors.toSet()));
        }

        return dto;
    }

    private UserDto convertUserToDto(User user) {
        UserDto dto = new UserDto();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        return dto;
    }
}
