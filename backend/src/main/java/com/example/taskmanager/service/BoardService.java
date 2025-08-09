package com.example.taskmanager.service;

import com.example.taskmanager.dto.BoardDto;
import com.example.taskmanager.dto.CreateBoardDto;
import com.example.taskmanager.dto.TaskListDto;
import com.example.taskmanager.dto.UserDto;
import com.example.taskmanager.exception.ValidationException;
import com.example.taskmanager.model.Board;
import com.example.taskmanager.model.TaskList;
import com.example.taskmanager.model.User;
import com.example.taskmanager.repository.BoardRepository;
import com.example.taskmanager.repository.TaskListRepository;
import com.example.taskmanager.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BoardService {

    private final BoardRepository boardRepository;
    private final UserRepository userRepository;
    private final MethodologyService methodologyService;
    private final TaskListRepository taskListRepository;

    public BoardService(BoardRepository boardRepository, UserRepository userRepository, MethodologyService methodologyService, TaskListRepository taskListRepository) {
        this.boardRepository = boardRepository;
        this.userRepository = userRepository;
        this.methodologyService = methodologyService;
        this.taskListRepository = taskListRepository;
    }

    public List<BoardDto> getUserBoards(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ValidationException("User not found"));
        
        List<Board> boards = boardRepository.findByOwnerOrderByCreatedAtDesc(user);
        return boards.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public BoardDto createBoard(CreateBoardDto createBoardDto, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ValidationException("User not found"));

        Board board = new Board();
        board.setName(createBoardDto.getName());
        board.setDescription(createBoardDto.getDescription());
        board.setColor(createBoardDto.getColor());
        board.setMethodology(createBoardDto.getMethodology());
        board.setOwner(user);
        board.setCreatedAt(LocalDateTime.now());
        board.setUpdatedAt(LocalDateTime.now());

        Board savedBoard = boardRepository.save(board);
        
        // Crear listas por defecto según la metodología
        methodologyService.createDefaultTaskLists(savedBoard);
        
        return convertToDto(savedBoard);
    }

    public BoardDto getBoard(Long boardId, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ValidationException("User not found"));

        Board board = boardRepository.findById(boardId)
                .orElseThrow(() -> new ValidationException("Board not found"));

        if (!board.getOwner().equals(user)) {
            throw new ValidationException("You don't have permission to access this board");
        }

        return convertToDto(board);
    }

    public BoardDto updateBoard(Long boardId, CreateBoardDto updateBoardDto, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ValidationException("User not found"));

        Board board = boardRepository.findById(boardId)
                .orElseThrow(() -> new ValidationException("Board not found"));

        if (!board.getOwner().equals(user)) {
            throw new ValidationException("You don't have permission to modify this board");
        }

        board.setName(updateBoardDto.getName());
        board.setDescription(updateBoardDto.getDescription());
        board.setColor(updateBoardDto.getColor());
        if (updateBoardDto.getMethodology() != null) {
            board.setMethodology(updateBoardDto.getMethodology());
        }
        board.setUpdatedAt(LocalDateTime.now());

        Board savedBoard = boardRepository.save(board);
        return convertToDto(savedBoard);
    }

    public void deleteBoard(Long boardId, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ValidationException("User not found"));

        Board board = boardRepository.findById(boardId)
                .orElseThrow(() -> new ValidationException("Board not found"));

        if (!board.getOwner().equals(user)) {
            throw new ValidationException("You don't have permission to delete this board");
        }

        boardRepository.delete(board);
    }

    private BoardDto convertToDto(Board board) {
        UserDto ownerDto = new UserDto(
                board.getOwner().getId(),
                board.getOwner().getUsername(),
                board.getOwner().getEmail(),
                board.getOwner().getFirstName(),
                board.getOwner().getLastName(),
                board.getOwner().getRole().name()
        );

        return new BoardDto(
                board.getId(),
                board.getName(),
                board.getDescription(),
                board.getColor(),
                board.getMethodology(),
                board.getCreatedAt(),
                board.getUpdatedAt(),
                ownerDto
        );
    }

    public List<TaskListDto> getBoardTaskLists(Long boardId, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ValidationException("User not found"));
        
        Board board = boardRepository.findById(boardId)
                .orElseThrow(() -> new ValidationException("Board not found"));
        
        // Check if user has access to this board
        if (!board.getOwner().equals(user)) {
            throw new ValidationException("Access denied to this board");
        }

        List<TaskList> taskLists = taskListRepository.findByBoardIdOrderByPositionAsc(boardId);
        
        return taskLists.stream().map(this::convertTaskListToDto).toList();
    }

    private TaskListDto convertTaskListToDto(TaskList taskList) {
        TaskListDto dto = new TaskListDto();
        dto.setId(taskList.getId());
        dto.setName(taskList.getTitle()); // TaskList uses 'title' field
        dto.setPosition(taskList.getPosition());
        dto.setCreatedAt(taskList.getCreatedAt());
        dto.setUpdatedAt(taskList.getUpdatedAt());
        // Tasks will be loaded separately if needed
        return dto;
    }
}
