package com.example.taskmanager.controller;

import com.example.taskmanager.dto.BoardDto;
import com.example.taskmanager.dto.CreateBoardDto;
import com.example.taskmanager.dto.TaskListDto;
import com.example.taskmanager.model.Board;
import com.example.taskmanager.service.BoardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/boards")
@Tag(name = "Boards", description = "Board management APIs")
@SecurityRequirement(name = "jwt")
public class BoardController {

    @Autowired
    private BoardService boardService;

    @GetMapping
    @Operation(summary = "Get user boards", description = "Get all boards for the authenticated user")
    public ResponseEntity<List<BoardDto>> getUserBoards(Authentication authentication) {
        String username = authentication.getName();
        List<BoardDto> boards = boardService.getUserBoards(username);
        return ResponseEntity.ok(boards);
    }

    @PostMapping
    @Operation(summary = "Create board", description = "Create a new board")
    public ResponseEntity<BoardDto> createBoard(
            @Valid @RequestBody CreateBoardDto createBoardDto, 
            Authentication authentication) {
        String username = authentication.getName();
        BoardDto board = boardService.createBoard(createBoardDto, username);
        return ResponseEntity.ok(board);
    }

    @GetMapping("/{boardId}")
    @Operation(summary = "Get board", description = "Get a specific board by ID")
    public ResponseEntity<BoardDto> getBoard(
            @PathVariable Long boardId, 
            Authentication authentication) {
        String username = authentication.getName();
        BoardDto board = boardService.getBoard(boardId, username);
        return ResponseEntity.ok(board);
    }

    @PutMapping("/{boardId}")
    @Operation(summary = "Update board", description = "Update an existing board")
    public ResponseEntity<BoardDto> updateBoard(
            @PathVariable Long boardId,
            @Valid @RequestBody CreateBoardDto updateBoardDto,
            Authentication authentication) {
        String username = authentication.getName();
        BoardDto board = boardService.updateBoard(boardId, updateBoardDto, username);
        return ResponseEntity.ok(board);
    }

    @DeleteMapping("/{boardId}")
    @Operation(summary = "Delete board", description = "Delete a board")
    public ResponseEntity<String> deleteBoard(
            @PathVariable Long boardId, 
            Authentication authentication) {
        String username = authentication.getName();
        boardService.deleteBoard(boardId, username);
        return ResponseEntity.ok("Board deleted successfully");
    }

    @GetMapping("/{boardId}/lists")
    @Operation(summary = "Get board task lists", description = "Get all task lists for a specific board")
    public ResponseEntity<List<TaskListDto>> getBoardTaskLists(
            @PathVariable Long boardId, 
            Authentication authentication) {
        String username = authentication.getName();
        List<TaskListDto> taskLists = boardService.getBoardTaskLists(boardId, username);
        return ResponseEntity.ok(taskLists);
    }
}
